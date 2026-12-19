import { useLayoutEffect, useRef, useState } from 'react'
import { usePauseOffscreen } from '@/shared/lib/hooks/usePauseOffscreen'

interface MarqueeProps {
  items: string[]
  speed?: number
  direction?: 'left' | 'right'
}

export function Marquee({ items, speed = 40, direction = 'left' }: MarqueeProps) {
  const containerRef = usePauseOffscreen<HTMLDivElement>()
  const trackRef = useRef<HTMLDivElement>(null)
  const [copies, setCopies] = useState(2)
  const [duration, setDuration] = useState<number | null>(null)
  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useLayoutEffect(() => {
    if (prefersReducedMotion) return
    const container = containerRef.current
    const track = trackRef.current
    if (!container || !track) return

    // One copy's width, whatever `copies` currently is. The loop shifts by
    // exactly one copy's width every cycle, so if a copy is narrower than
    // the viewport, the track runs out of content past its last copy's
    // right edge before the loop point — visible blank space on short
    // lists / wide screens. Enough copies must exist to cover the
    // viewport for the *entire* cycle, not just at rest.
    const unit = track.scrollWidth / copies
    const needed = Math.max(2, Math.ceil(container.clientWidth / unit) + 1)

    if (needed !== copies) {
      setCopies(needed)
      return
    }

    // Measured exactly once per `copies` settling, synchronously before
    // paint, and never again afterward. Changing the `animation`
    // shorthand's duration on an element that is already animating
    // restarts it from 0% — re-measuring later (e.g. after a web-font
    // load) would cause a visible snap back to the start mid-scroll. A
    // slightly-off speed before fonts finish loading is a harmless
    // cosmetic nit; a snap is not.
    setDuration(unit / speed)
  }, [items, speed, copies, prefersReducedMotion, containerRef])

  const repeated = prefersReducedMotion ? items : Array.from({ length: copies }, () => items).flat()

  return (
    <div
      ref={containerRef}
      className="overflow-hidden"
      onMouseEnter={(e) => {
        e.currentTarget.style.setProperty('--play-state', 'paused')
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.setProperty('--play-state', 'running')
      }}
    >
      <div
        ref={trackRef}
        className={prefersReducedMotion ? 'flex flex-wrap justify-center gap-y-3 px-4' : 'flex w-max items-center'}
        style={
          duration && !prefersReducedMotion
            ? ({
                '--marquee-copies': copies,
                animation: `${direction === 'left' ? 'marquee-left' : 'marquee-right'} ${duration}s linear infinite`,
                animationPlayState: 'var(--play-state, running)',
              } as React.CSSProperties)
            : undefined
        }
      >
        {repeated.map((item, index) => (
          // Spacing lives on each item (mr-4) rather than as a `gap` on the
          // track. `gap` only inserts space *between* siblings — one fewer
          // gap than there are items — so shifting by exactly one copy's
          // share of the track falls half a gap short of one copy's true
          // stride, causing a small but structural snap every loop. Every
          // item, including the very last one, must keep its own trailing
          // margin so every copy is byte-for-byte the same width.
          <span
            key={`${item}-${index}`}
            aria-hidden={index >= items.length || undefined}
            className="mr-4 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-text shadow-(--shadow-soft)"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { useMediaQuery } from '@/shared/lib/hooks/useMediaQuery'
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
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    const track = trackRef.current
    const container = containerRef.current
    if (!track || !container || prefersReducedMotion) return

    // Read both widths after layout. Keep the duration stable across font loads
    // and resize only the number of copies needed to cover a wide viewport.
    let trackWidth = 0
    let viewportWidth = 0
    const observer = new ResizeObserver(entries => {
      for (const entry of entries) {
        if (entry.target === track) trackWidth = entry.contentRect.width
        if (entry.target === container) viewportWidth = entry.contentRect.width
      }
      if (!trackWidth || !viewportWidth) return
      const unitWidth = trackWidth / copies
      setCopies(Math.max(2, Math.ceil(viewportWidth / unitWidth) + 1))
      if (!track.style.getPropertyValue('--marquee-duration')) {
        track.style.setProperty('--marquee-duration', `${unitWidth / speed}s`)
      }
    })
    observer.observe(track)
    observer.observe(container)
    return () => observer.disconnect()
  }, [copies, speed, prefersReducedMotion, containerRef])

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
          !prefersReducedMotion
            ? ({
                '--marquee-copies': copies,
                animation: `${direction === 'left' ? 'marquee-left' : 'marquee-right'} var(--marquee-duration, 0s) linear infinite`,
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

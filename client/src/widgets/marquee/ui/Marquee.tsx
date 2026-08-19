import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

interface MarqueeProps {
  items: string[]
  speed?: number
  direction?: 'left' | 'right'
}

export function Marquee({ items, speed = 40, direction = 'left' }: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const pausedRef = useRef(false)

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    let cancelled = false
    let onTick: ((time: number, deltaMs: number) => void) | undefined

    const start = () => {
      if (cancelled) return

      // Exact DOM distance between the first item of the first copy and the
      // first item of the second copy — avoids the half-gap rounding error
      // you get from assuming distance === scrollWidth / 2. Measured only
      // after web fonts are ready: measuring earlier (against the browser's
      // temporary fallback font, before Inter finishes loading over the
      // network) locks in a distance that Inter's slightly different glyph
      // widths then make wrong, which shows up as a jump right at the loop
      // point once the font swaps in and the pills reflow.
      const secondCopyStart = track.children[items.length] as HTMLElement | undefined
      const distance = secondCopyStart?.offsetLeft ?? track.scrollWidth / 2
      if (!distance) return

      // A raw per-frame accumulator wrapped by modulo, rather than a GSAP
      // repeat()'d tween — a repeating tween's value resets to its start at
      // each cycle boundary, which is exactly the kind of thing that can
      // produce a visible snap; this way there is no "cycle boundary" at
      // all, just a number that grows forever and gets wrapped into range
      // on every single frame.
      let x = 0
      const sign = direction === 'left' ? -1 : 1

      onTick = (_time, deltaMs) => {
        if (pausedRef.current) return
        x += sign * speed * (deltaMs / 1000)
        const wrapped = gsap.utils.wrap(-distance, 0, x)
        track.style.transform = `translate3d(${direction === 'left' ? wrapped : wrapped + distance}px, 0, 0)`
      }
      gsap.ticker.add(onTick)
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(start)
    } else {
      start()
    }

    return () => {
      cancelled = true
      if (onTick) gsap.ticker.remove(onTick)
    }
  }, [items, speed, direction])

  const doubled = [...items, ...items]

  return (
    <div
      className="overflow-hidden"
      onMouseEnter={() => {
        pausedRef.current = true
      }}
      onMouseLeave={() => {
        pausedRef.current = false
      }}
    >
      <div ref={trackRef} className="flex w-max items-center gap-4 will-change-transform">
        {doubled.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-text shadow-(--shadow-soft)"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

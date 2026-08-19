import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

interface MarqueeProps {
  items: string[]
  speed?: number
  direction?: 'left' | 'right'
}

export function Marquee({ items, speed = 40, direction = 'left' }: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const tweenRef = useRef<gsap.core.Tween>(null)

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Exact DOM distance between the first item of the first copy and the
      // first item of the second copy — avoids the half-gap rounding error
      // you get from assuming distance === scrollWidth / 2.
      const secondCopyStart = track.children[items.length] as HTMLElement | undefined
      const distance = secondCopyStart?.offsetLeft ?? track.scrollWidth / 2
      if (!distance) return

      gsap.set(track, { x: direction === 'left' ? 0 : -distance })

      tweenRef.current = gsap.to(track, {
        x: direction === 'left' ? `-=${distance}` : `+=${distance}`,
        duration: distance / speed,
        ease: 'none',
        repeat: -1,
        modifiers: {
          x: (x) => {
            const value = parseFloat(x)
            const wrapped = direction === 'left' ? gsap.utils.wrap(-distance, 0, value) : gsap.utils.wrap(0, distance, value)
            return `${wrapped}px`
          },
        },
      })
    })

    return () => ctx.revert()
  }, [items, speed, direction])

  const doubled = [...items, ...items]

  return (
    <div
      className="overflow-hidden"
      onMouseEnter={() => tweenRef.current?.pause()}
      onMouseLeave={() => tweenRef.current?.resume()}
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

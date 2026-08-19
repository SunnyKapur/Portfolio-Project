import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

interface MarqueeProps {
  items: string[]
  speed?: number
}

export function Marquee({ items, speed = 40 }: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const tweenRef = useRef<gsap.core.Tween>(null)

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const distance = track.scrollWidth / 2
      tweenRef.current = gsap.to(track, {
        x: -distance,
        duration: distance / speed,
        ease: 'none',
        repeat: -1,
      })
    })

    return () => ctx.revert()
  }, [items, speed])

  const doubled = [...items, ...items]

  return (
    <div
      className="overflow-hidden"
      onMouseEnter={() => tweenRef.current?.pause()}
      onMouseLeave={() => tweenRef.current?.resume()}
    >
      <div ref={trackRef} className="flex w-max items-center gap-12 will-change-transform">
        {doubled.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="text-4xl font-semibold text-text-muted/40 sm:text-5xl"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

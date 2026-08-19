import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { heroStats } from '../lib/hero.data'

gsap.registerPlugin(ScrollTrigger)

export function HeroStats() {
  const rootRef = useRef<HTMLDListElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      const numberEls = root.querySelectorAll<HTMLElement>('[data-stat-value]')

      numberEls.forEach((el) => {
        const target = Number(el.dataset.statValue)
        const decimals = el.dataset.statValue?.includes('.') ? 1 : 0
        const counter = { value: 0 }

        gsap.to(counter, {
          value: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            once: true,
          },
          onUpdate: () => {
            el.textContent = counter.value.toFixed(decimals)
          },
        })
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <dl ref={rootRef} className="flex flex-wrap gap-x-10 gap-y-4">
      {heroStats.map((stat) => (
        <div key={stat.label}>
          <dt className="text-sm text-text-muted">{stat.label}</dt>
          <dd className="text-3xl font-semibold text-text">
            <span data-stat-value={stat.value}>0</span>
            {stat.suffix}
          </dd>
        </div>
      ))}
    </dl>
  )
}

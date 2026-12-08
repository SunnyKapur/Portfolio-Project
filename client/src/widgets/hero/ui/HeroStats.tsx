import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { heroStats } from '../lib/hero.data'

gsap.registerPlugin(ScrollTrigger)

export function HeroStats() {
  const rootRef = useRef<HTMLDListElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const numberEls = root.querySelectorAll<HTMLElement>('[data-stat-value]')

      numberEls.forEach((el) => {
        const target = Number(el.dataset.statValue)
        const decimals = el.dataset.statValue?.includes('.') ? 1 : 0
        const counter = { value: 0 }
        el.textContent = '0'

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
    <dl ref={rootRef} className="grid max-w-xl grid-cols-3 gap-3 sm:gap-6">
      {heroStats.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse justify-end gap-1.5">
          <dt className="text-xs leading-snug text-text-muted sm:text-sm">{stat.label}</dt>
          <dd className="text-2xl font-semibold tracking-tight text-text tabular-nums sm:text-3xl">
            <span aria-hidden>
              <span data-stat-value={stat.value}>{stat.value}</span>
              {stat.suffix}
            </span>
            <span className="sr-only">{stat.value}{stat.suffix}</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}

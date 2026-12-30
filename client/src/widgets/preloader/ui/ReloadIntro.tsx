import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { siteConfig } from '@/shared/config/site'
import { Starfield } from '@/shared/ui/Starfield'
import { useHydrated } from '@/shared/lib/hooks/useHydrated'

function shouldPlayIntro() {
  const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
  return navigation?.type === 'reload' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function ReloadIntro() {
  const hydrated = useHydrated()
  const [finished, setFinished] = useState(false)
  const visible = hydrated && !finished && shouldPlayIntro()
  const root = useRef<HTMLDivElement>(null)
  const count = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const overlay = root.current
    const number = count.current
    if (!overlay || !number) return

    const context = gsap.context(() => {
      const timeline = gsap.timeline({ onComplete: () => setFinished(true) })
      timeline
        .from('[data-letter]', { yPercent: 110, opacity: 0, stagger: 0.025, duration: 0.45, ease: 'power4.out' })
        .fromTo('[data-progress]', { scaleX: 0 }, {
          scaleX: 1,
          duration: 0.9,
          ease: 'power2.inOut',
          onUpdate() {
            number.textContent = String(Math.round(this.ratio * 100)).padStart(3, '0')
          },
        }, 0)
        .to(overlay, { yPercent: -100, duration: 0.4, ease: 'power3.inOut' }, '+=0.1')
    }, overlay)

    return () => context.revert()
  }, [visible])

  if (!visible) return null

  return (
    <div ref={root} aria-hidden data-theme="dark"
      className="pointer-events-none fixed inset-0 z-1000 flex items-end justify-between overflow-hidden bg-bg p-8 sm:p-12">
      <Starfield />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="absolute size-96 rounded-full bg-accent-deep opacity-30 blur-3xl" />
        <div className="relative overflow-hidden whitespace-pre font-display text-4xl font-semibold tracking-tight text-accent sm:text-6xl">
          {Array.from(siteConfig.name, (letter, index) => (
            <span key={index} data-letter className="inline-block">{letter}</span>
          ))}
        </div>
      </div>
      <div className="absolute inset-x-8 bottom-28 h-px bg-border sm:inset-x-12 sm:bottom-40">
        <div data-progress className="h-full origin-left bg-accent-deep" />
      </div>
      <span className="relative text-sm uppercase tracking-[0.3em] text-text-muted">Loading</span>
      <span ref={count} className="relative font-mono text-6xl font-semibold text-accent-deep sm:text-8xl">000</span>
    </div>
  )
}

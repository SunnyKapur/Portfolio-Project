import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { siteConfig } from '@/shared/config/site'
import { Starfield } from '@/shared/ui/Starfield'
import { useHydrated } from '@/shared/lib/hooks/useHydrated'
import './reload-intro.css'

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
        .from('.intro-horizon', { yPercent: 33, opacity: .15, duration: .95, ease: 'power3.out' }, 0)
        .from('.intro-mark', { scale: .65, opacity: 0, duration: .5, ease: 'power3.out' }, 0)
        .fromTo('.intro-ink', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .6, ease: 'power2.inOut' }, 0)
        .from('[data-letter]', {
          yPercent: 40, opacity: 0, stagger: { each: .028, from: 'center' },
          duration: .44, ease: 'power3.out',
        }, .14)
        .fromTo('[data-progress]', { scaleX: 0 }, {
          scaleX: 1,
          duration: 0.9,
          ease: 'power2.inOut',
          onUpdate() {
            number.textContent = String(Math.round(this.ratio * 100)).padStart(3, '0')
          },
        }, 0)
        .to('.intro-signature', { scale: 1.16, opacity: 0, duration: .28, ease: 'power2.in' }, .96)
        .to('.intro-horizon', { scale: 1.42, yPercent: -48, duration: .4, ease: 'power3.in' }, 1)
        .to(overlay, { opacity: 0, duration: .28, ease: 'power2.inOut' }, 1.12)
    }, overlay)

    return () => context.revert()
  }, [visible])

  if (!visible) return null

  return (
    <div ref={root} aria-hidden data-theme="dark"
      className="reload-intro pointer-events-none fixed inset-0 z-1000 overflow-hidden">
      <Starfield />
      <div className="intro-horizon" />
      <div className="intro-signature">
        <svg className="intro-mark" viewBox="0 0 128 92" fill="none">
          <defs>
            <mask id="intro-nib" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
              <path className="intro-ink" pathLength="1" strokeDasharray="1" stroke="white"
                strokeWidth="11" strokeLinecap="round" d="M40 25C72 -9 3 23 17 30C25 35 50 33 43 43C33 54 -3 56 24 41" />
            </mask>
          </defs>
          <g transform="rotate(-20 64 46)" stroke="#c6adff">
            <ellipse cx="64" cy="46" rx="63" ry="18" strokeOpacity=".45" />
            <ellipse className="intro-comet" cx="64" cy="46" rx="63" ry="18" pathLength="100" strokeDasharray="10 90" strokeWidth="1.6" />
          </g>
          <circle cx="64" cy="46" r="37" fill="#cbbaff" stroke="#f5edff" />
          <g transform="translate(32 14)">
            <path mask="url(#intro-nib)" fill="#18122a" d="M39 26C45 21 50 13 45 13C38 13 20 23 20 27C20 30 44 30 47 38C51 49 23 58 13 54C5 50 13 42 24 41C18 45 14 49 21 48C29 48 41 43 40 41C38 38 14 38 12 30C9 19 36 5 47 8C59 11 50 24 39 26Z"/>
          </g>
        </svg>
        <div className="intro-name">
          {Array.from(siteConfig.name, (letter, index) => (
            <span key={index} data-letter className="inline-block">{letter}</span>
          ))}
        </div>
      </div>
      <div className="intro-meter">
        <div className="intro-track">
          <div data-progress className="h-full origin-left" />
        </div>
        <span>Loading</span>
        <span ref={count} className="intro-number">000</span>
      </div>
    </div>
  )
}

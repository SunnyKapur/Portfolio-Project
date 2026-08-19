import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import SplitType from 'split-type'
import { Container } from '@/shared/ui/Container'
import { siteConfig } from '@/shared/config/site'
import { isAppReady, onAppReady } from '@/shared/lib/appReady'
import { HeroStats } from './HeroStats'
import { MagneticButton } from './MagneticButton'
import { HeroVisual } from './HeroVisual'

export function HeroSection() {
  const rootRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    const headline = headlineRef.current
    if (!root || !headline) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let cleanupReadyListener: (() => void) | undefined

    const ctx = gsap.context(() => {
      const split = new SplitType(headline, { types: 'chars', tagName: 'span' })

      if (prefersReducedMotion) {
        gsap.set([split.chars, '[data-hero-fade]'], { opacity: 1, y: 0 })
        return
      }

      gsap.set(split.chars, { yPercent: 120, opacity: 0 })
      gsap.set('[data-hero-fade]', { opacity: 0, y: 24 })

      const play = () => {
        gsap
          .timeline({ defaults: { ease: 'power4.out' } })
          .to(split.chars, {
            yPercent: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.025,
          })
          .to(
            '[data-hero-fade]',
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.12,
            },
            '-=0.5',
          )
      }

      // Only wait on the preloader when it's actually still running (i.e.
      // this is the very first paint) — on later route navigations back to
      // "/" it has already fired, so play immediately instead of hanging.
      if (isAppReady()) {
        play()
      } else {
        cleanupReadyListener = onAppReady(play)
      }

      return () => {
        split.revert()
      }
    }, root)

    return () => {
      ctx.revert()
      cleanupReadyListener?.()
    }
  }, [])

  return (
    <section ref={rootRef} className="relative flex min-h-[calc(100vh-65px)] items-center overflow-hidden">
      <div
        aria-hidden
        className="animate-float-blob pointer-events-none absolute right-0 top-1/2 h-[32rem] w-[32rem] -translate-y-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: 'var(--gradient-primary)' }}
      />

      <Container className="relative grid items-center gap-16 py-20 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <span
            data-hero-fade
            className="inline-flex items-center rounded-full border border-[var(--color-border)] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em]"
          >
            <span className="text-gradient">{siteConfig.role}</span>
          </span>

          <h1
            ref={headlineRef}
            className="mt-6 text-balance text-6xl font-semibold leading-[0.98] tracking-tight sm:text-7xl md:text-8xl"
          >
            {siteConfig.name}
          </h1>

          <p data-hero-fade className="mt-7 max-w-lg text-lg text-[var(--color-text-muted)]">
            {siteConfig.tagline}
          </p>

          <div data-hero-fade className="mt-10 flex flex-wrap items-center gap-6">
            <MagneticButton href="/projects">View my work</MagneticButton>
            <a
              href="/contact"
              className="text-sm font-medium text-[var(--color-text)] underline-offset-4 hover:underline"
            >
              Get in touch →
            </a>
          </div>

          <div data-hero-fade className="mt-16">
            <HeroStats />
          </div>
        </div>

        <HeroVisual />
      </Container>

      <div
        aria-hidden
        className="absolute bottom-8 left-1/2 h-10 w-6 -translate-x-1/2 rounded-full border border-[var(--color-border)]"
      >
        <span className="absolute left-1/2 top-2 h-1.5 w-1 -translate-x-1/2 animate-bounce rounded-full bg-[var(--color-text-muted)]" />
      </div>
    </section>
  )
}

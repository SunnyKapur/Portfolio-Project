import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import SplitType from 'split-type'
import { Container } from '@/shared/ui/Container'
import { siteConfig } from '@/shared/config/site'
import { HeroStats } from './HeroStats'
import { MagneticButton } from './MagneticButton'

export function HeroSection() {
  const rootRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    const headline = headlineRef.current
    if (!root || !headline) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      const split = new SplitType(headline, { types: 'chars', tagName: 'span' })

      if (prefersReducedMotion) {
        gsap.set([split.chars, '[data-hero-fade]'], { opacity: 1, y: 0 })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      tl.set(split.chars, { yPercent: 120, opacity: 0 })
        .set('[data-hero-fade]', { opacity: 0, y: 24 })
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

      return () => {
        split.revert()
      }
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={rootRef} className="relative flex min-h-[calc(100vh-65px)] items-center overflow-hidden">
      <div
        aria-hidden
        className="animate-float-blob pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full opacity-30 blur-3xl"
        style={{ background: 'var(--color-accent)' }}
      />
      <div
        aria-hidden
        className="animate-float-blob pointer-events-none absolute -right-32 bottom-1/4 h-96 w-96 rounded-full opacity-25 blur-3xl"
        style={{ background: 'var(--color-accent-2)', animationDelay: '-8s' }}
      />

      <Container className="relative py-20">
        <p data-hero-fade className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
          {siteConfig.role}
        </p>

        <h1
          ref={headlineRef}
          className="mt-4 text-balance text-5xl font-semibold leading-[1.05] sm:text-6xl md:text-7xl"
        >
          {siteConfig.name}
        </h1>

        <p data-hero-fade className="mt-6 max-w-xl text-lg text-[var(--color-text-muted)]">
          {siteConfig.tagline}
        </p>

        <div data-hero-fade className="mt-10 flex flex-wrap items-center gap-6">
          <MagneticButton href="/projects">View my work</MagneticButton>
          <a href="/contact" className="text-sm font-medium text-[var(--color-text)] underline-offset-4 hover:underline">
            Get in touch →
          </a>
        </div>

        <div data-hero-fade className="mt-16">
          <HeroStats />
        </div>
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

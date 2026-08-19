import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import SplitType from 'split-type'
import { Container } from '@/shared/ui/Container'
import { siteConfig } from '@/shared/config/site'
import { isAppReady, onAppReady } from '@/shared/lib/appReady'
import { HeroStats } from './HeroStats'
import { MagneticButton } from '@/shared/ui/MagneticButton'
import { HeroVisual } from './HeroVisual'
import { HeroBackdrop } from './HeroBackdrop'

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
      // "words, chars" (not just "chars") keeps each word's characters
      // wrapped together so the browser still wraps at word boundaries —
      // char-only splitting lets individual letters end up on either side
      // of a line break.
      const split = new SplitType(headline, { types: 'words,chars', tagName: 'span' })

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
            stagger: 0.02,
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
    <section ref={rootRef} className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32">
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <div
          className="animate-ken-burns absolute inset-0 bg-cover bg-center opacity-45"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80')" }}
        />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-bg via-bg/60 to-bg/20" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-bg/40 via-transparent to-bg" />
      <HeroBackdrop />
      <div
        aria-hidden
        className="animate-float-blob pointer-events-none absolute right-0 top-1/2 h-128 w-128 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: 'var(--gradient-primary)' }}
      />

      <Container className="relative grid items-center gap-16 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p data-hero-fade className="text-sm uppercase tracking-[0.3em] text-text-muted">
            Hi, I'm {siteConfig.name} — {siteConfig.role}
          </p>

          <h1
            ref={headlineRef}
            className="mt-6 text-balance text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl"
          >
            I build web experiences that <em className="text-accent not-italic">feel as good</em> as they look.
          </h1>

          <p data-hero-fade className="mt-7 max-w-lg text-lg text-text-muted">
            From data model to pixel: clean architecture, typed end-to-end, and animation that earns its place
            instead of just decorating the page.
          </p>

          <div data-hero-fade className="mt-10 flex flex-wrap items-center gap-6">
            <MagneticButton href="/projects">View my work</MagneticButton>
            <Link to="/contact" className="text-sm font-medium text-text underline-offset-4 hover:underline">
              Get in touch →
            </Link>
          </div>

          <div data-hero-fade className="mt-16">
            <HeroStats />
          </div>
        </div>

        <HeroVisual />
      </Container>

      <div
        aria-hidden
        className="absolute bottom-8 left-1/2 h-10 w-6 -translate-x-1/2 rounded-full border border-border"
      >
        <span className="absolute left-1/2 top-2 h-1.5 w-1 -translate-x-1/2 animate-bounce rounded-full bg-text-muted" />
      </div>
    </section>
  )
}

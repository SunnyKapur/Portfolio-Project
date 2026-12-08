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
import { HeroCurve } from './HeroCurve'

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
            duration: 0.62,
            stagger: 0.012,
          })
          .to(
            '[data-hero-fade]',
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.07,
            },
            0.22,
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
    <section
      ref={rootRef}
      data-theme="dark"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden pt-16 pb-24 sm:pt-20 lg:pt-16 lg:pb-28"
    >
      {/* Pinned to the dark palette regardless of the site-wide toggle — this
          section always sits on the dark space-photo backdrop (RootLayout),
          so its text must stay light-on-dark either way. Every themed color
          utility below re-reads its CSS variable locally so this cascades
          correctly, except plain elements that only inherited a color from
          the page body — those (this h1, HeroStats' dd) needed an explicit
          text color class added so they pick the local scope up too. */}
      {/* The photo/overlay backdrop lives in RootLayout now, so it can extend
          up behind the floating header too — see HOME_BACKGROUND_IMAGE there. */}
      <HeroBackdrop />
      <div
        aria-hidden
        className="animate-float-blob pointer-events-none absolute right-0 top-1/2 h-128 w-128 -translate-y-1/2 rounded-full bg-accent-deep opacity-20 blur-3xl"
      />
      <HeroCurve />

      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.22fr_0.78fr] lg:gap-14">
        <div>
          <p data-hero-fade className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted sm:text-sm">
            <span aria-hidden className="h-px w-6 shrink-0 bg-accent" />
            {siteConfig.name} · {siteConfig.role}
          </p>

          <h1
            ref={headlineRef}
            className="mt-5 max-w-[12ch] text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-text"
          >
            I build and ship <em className="text-violet-300 not-italic">full-stack</em> products.
          </h1>

          <p data-hero-fade className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-text-muted sm:text-lg">
            I build React interfaces, Node.js APIs, and Flutter apps, and take them from the first prototype to production.
          </p>

          <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-5">
            <MagneticButton href="/projects">View my work</MagneticButton>
            <Link to="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-medium text-text transition-colors hover:border-violet-300 hover:bg-white/10">
              Get in touch <span aria-hidden>↗</span>
            </Link>
          </div>

          <div data-hero-fade className="mt-9 border-t border-white/15 pt-6 sm:mt-11">
            <HeroStats />
          </div>
        </div>

        <HeroVisual />
      </Container>

    </section>
  )
}

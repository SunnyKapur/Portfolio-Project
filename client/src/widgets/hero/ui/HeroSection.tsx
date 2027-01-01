import { Link } from 'react-router-dom'
import { usePauseOffscreen } from '@/shared/lib/hooks/usePauseOffscreen'
import { Container } from '@/shared/ui/Container'
import { siteConfig } from '@/shared/config/site'
import { HeroStats } from './HeroStats'
import { MagneticButton } from '@/shared/ui/MagneticButton'
import { HeroVisual } from './HeroVisual'
import { HeroBackdrop } from './HeroBackdrop'
import { HeroCurve } from './HeroCurve'
import { ParticleWord } from './ParticleWord'
import { useEffect } from 'react'
import { useMediaQuery } from '@/shared/lib/hooks/useMediaQuery'


export function HeroSection() {
  const heroRef = usePauseOffscreen<HTMLElement>()
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  useEffect(() => {
    const hero = heroRef.current
    if (!hero || reduced) return
    let frame = 0
    let last = -1
    let distance = hero.offsetHeight * 0.68
    function update() {
      frame = 0
      if (!hero) return
      const ratio = Math.min(1, Math.max(0, scrollY / distance))
      if (last !== ratio) {
        hero.style.setProperty('--dusk', ratio.toFixed(3))
        last = ratio
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const resize = new ResizeObserver(() => {
      distance = hero.offsetHeight * 0.68
      schedule()
    })
    resize.observe(hero)
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      resize.disconnect()
      hero.style.removeProperty('--dusk')
    }
  }, [heroRef, reduced])
  return (
    <section
      ref={heroRef}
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
          up behind the floating header too — see the responsive picture there. */}
      <HeroBackdrop />
      <div
        aria-hidden
        className="animate-float-blob pointer-events-none absolute right-0 top-1/2 h-128 w-128 -translate-y-1/2 rounded-full bg-accent-deep opacity-10 blur-3xl"
      />
      <div aria-hidden className="sunset"><div className="sunset-disc" /></div>
      <HeroCurve />

      <Container className="relative grid items-center gap-y-9 sm:gap-y-11 md:grid-cols-[1.22fr_0.78fr] md:gap-x-10 lg:gap-x-14">
        <div className="hero-copy">
          <p className="flex items-center gap-3 text-sm font-medium text-text-muted">
            <span aria-hidden className="h-px w-6 shrink-0 bg-accent" />
            <span className="flex flex-col gap-1 min-[440px]:flex-row min-[440px]:gap-3">
              <span className="text-text">{siteConfig.name}</span>
              <span className="min-[440px]:border-l min-[440px]:border-white/25 min-[440px]:pl-3">{siteConfig.role}</span>
            </span>
          </p>

          <h1
            className="mt-5 max-w-[7em] text-[clamp(min(11.4vw,2.75rem),7vw,5.5rem)] font-[680] leading-[1.04] tracking-[-0.035em] text-text"
          >
            I build and ship <ParticleWord>full-stack</ParticleWord> products.
          </h1>

          <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-text-muted sm:text-lg">
            I built the publishing tools for{' '}
            <Link to="/projects/gramsabha-news-cms" className="whitespace-nowrap text-text underline decoration-violet-300/60 underline-offset-4 hover:decoration-violet-200">GramSabha News</Link>{' '}
            with React and Node.js. I also build mobile apps with Flutter.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2 min-[370px]:gap-5">
            <MagneticButton href="/projects" className="max-[370px]:px-4">View my work</MagneticButton>
            <Link to="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/20 px-4 min-[370px]:px-5 text-sm font-medium text-text transition-colors hover:border-violet-300 hover:bg-white/10">
              Get in touch <span aria-hidden>↗</span>
            </Link>
          </div>
        </div>

        <HeroVisual />

        <div className="border-t border-white/15 pt-6 md:col-span-2 lg:col-span-1">
          <HeroStats />
        </div>
      </Container>

    </section>
  )
}

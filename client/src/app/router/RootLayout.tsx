import { useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from '@/widgets/header/ui/Header'
import { Footer } from '@/widgets/footer/ui/Footer'
import { Starfield } from '@/shared/ui/Starfield'
import { usePauseOffscreen } from '@/shared/lib/hooks/usePauseOffscreen'
import { metadata } from '@/shared/config/seo'
import { useHydrated } from '@/shared/lib/hooks/useHydrated'

export function RootLayout() {
  const { pathname, hash } = useLocation()
  const isHome = pathname === '/'
  const isAbout = pathname === '/about' || pathname === '/about/'
  const isContact = pathname === '/contact' || pathname === '/contact/'
  const isProjects = pathname === '/projects' || pathname === '/projects/'
  const previous = useRef<string | null>(null)
  const veil = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const { title, url, tags } = metadata(pathname)
    document.title = title
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url)
    for (const [key, value] of Object.entries(tags)) {
      document.querySelector(`meta[name="${key}"], meta[property="${key}"]`)?.setAttribute('content', value)
    }
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    // A visitor may already be reading the HTML before hydration completes.
    else if (previous.current !== null) window.scrollTo(0, 0)
    if (previous.current !== null && previous.current !== pathname && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const layer = veil.current
      layer?.getAnimations().forEach(animation => animation.cancel())
      const mobile = window.matchMedia('(max-width: 767px)').matches
      layer?.animate(mobile ? [
        { transform: 'translateY(0)', opacity: 0.24 },
        { transform: 'translateY(-100%)', opacity: 0 },
      ] : [
        { transform: 'translateY(0) skewY(-5deg)', opacity: 0.34 },
        { transform: 'translateY(-115%) skewY(7deg)', opacity: 0 },
      ], { duration: mobile ? 240 : 440, easing: 'cubic-bezier(.35,0,.2,1)' })
    }
    previous.current = pathname
  }, [pathname, hash])

  return (
    <div className="relative flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-1000"
      >
        Skip to content
      </a>
      {/* Anchored to the top of the page (not the viewport) so it sits behind
          the header too. Pinned dark regardless of the site-wide toggle —
          the "deep space" gradient overlays and Starfield below read
          `--color-bg`/white, which would wash toward near-white and hide
          the stars in light theme without this.
          Height is NOT a flat `h-screen`: Hero's actual content (headline
          wrap, stats, padding) runs well past one viewport height on
          narrow screens — measured up to ~165vh at 320px wide, ~126vh at
          768px, settling to ~105vh only at desktop widths. A backdrop
          capped at exactly 100vh left everything below that point (often
          including HeroStats) sitting on the plain page background while
          still using dark-theme text colors — readable-on-dark text on a
          light background is exactly the "text isn't visible" bug this
          fixes. These breakpoint heights carry a safety margin above the
          measured worst case at each tier. */}
      {isHome && <HomeBackdrop />}
      <Header onDarkBackdrop={isHome || isAbout || isContact || isProjects} />
      <div ref={veil} aria-hidden className="silk-page" />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer showInvitation={!isAbout && !isContact} />
    </div>
  )
}

function HomeBackdrop() {
  const hydrated = useHydrated()
  const backdropRef = usePauseOffscreen<HTMLDivElement>()
  return (
    <div
      ref={backdropRef}
      aria-hidden
      data-theme="dark"
      className="absolute inset-x-0 top-0 -z-10 h-[max(180vh,60rem)] overflow-hidden bg-bg lg:h-[max(115vh,48rem)]"
    >
      <picture>
        <source media="(max-width: 767px) and (orientation: portrait)" srcSet="/images/earth-tall.webp" />
        <img src="/images/earth-wide.webp" alt="" decoding="async" fetchPriority="low" className="animate-deep-dive absolute inset-0 h-full w-full object-cover opacity-70" />
      </picture>
      {hydrated && <Starfield />}
      <div className="absolute inset-0 bg-linear-to-r from-bg via-bg/45 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-b from-bg/30 via-transparent to-bg" />
    </div>
  )
}

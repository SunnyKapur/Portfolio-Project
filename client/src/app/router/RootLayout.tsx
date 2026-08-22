import { Outlet, useLocation } from 'react-router-dom'
import { Header } from '@/widgets/header/ui/Header'
import { Footer } from '@/widgets/footer/ui/Footer'
import { CustomCursor } from '@/shared/ui/CustomCursor'
import { Starfield } from '@/shared/ui/Starfield'
import { useSmoothScroll } from '@/shared/lib/hooks/useSmoothScroll'

// Sits behind a starfield, two gradient overlays, and a fixed 0.7 opacity —
// its own detail is mostly obscured, so a lower JPEG quality here is a
// meaningful byte saving with no visible cost.
const HOME_BACKGROUND_IMAGE = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=60'

export function RootLayout() {
  useSmoothScroll()
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <div className="relative flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-1000"
      >
        Skip to content
      </a>
      {/* Anchored to the top of the page (not the viewport) so it sits behind
          the header too, but still ends after ~one screen height instead of
          following the scroll into later sections. Pinned dark regardless of
          the site-wide theme toggle — the "deep space" gradient overlays and
          Starfield below read `--color-bg`/white, which would wash toward
          near-white and hide the stars in light theme without this. */}
      {isHome && (
        <div aria-hidden data-theme="dark" className="absolute inset-x-0 top-0 -z-10 h-screen overflow-hidden">
          <div
            className={`absolute inset-0 bg-cover bg-center opacity-70 ${prefersReducedMotion ? '' : 'animate-deep-dive'}`}
            style={{ backgroundImage: `url('${HOME_BACKGROUND_IMAGE}')` }}
          />
          <Starfield />
          <div className="absolute inset-0 bg-linear-to-r from-bg via-bg/45 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-b from-bg/30 via-transparent to-bg" />
        </div>
      )}

      {/* No mix-blend-mode: a fixed, full-viewport blended layer forces the
          browser to re-flatten/repaint against everything scrolling
          beneath it on every frame, which is exactly the kind of
          always-on, sitewide cost that shows up as general scroll jank.
          Plain low-opacity texture reads almost identically at this
          opacity without that cost. */}
      <div aria-hidden className="bg-grain pointer-events-none fixed inset-0 z-1 opacity-[0.05]" />
      <CustomCursor />
      <Header />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

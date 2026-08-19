import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Mounted once at the app root. Bridges Lenis (smooth scroll) with GSAP's
// ScrollTrigger so scroll-driven animations stay in sync with the smoothed
// scroll position instead of the raw, jumpy native scroll.
export function useSmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const onTick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(onTick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // React Router doesn't reset scroll position on navigation, and Lenis
  // keeps its own virtual scroll state independent of native scroll — so
  // without this, landing on a new route keeps whatever scroll position
  // the previous route was left at instead of starting at the top. When
  // Lenis is running, let it glide there with its normal easing instead of
  // snapping instantly — reduced-motion users (no Lenis instance) still
  // get a plain instant jump via the native fallback below.
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0)
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname])
}

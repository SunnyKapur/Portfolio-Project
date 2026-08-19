import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Fades/slides in every element matching `selector` inside the returned
// ref as it scrolls into view. Intended for section-level reveal effects.
export function useScrollReveal<T extends HTMLElement>(selector = '[data-reveal]') {
  const ref = useRef<T>(null)

  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      const targets = root.querySelectorAll(selector)
      if (!targets.length) return

      if (prefersReducedMotion) {
        gsap.set(targets, { opacity: 1, y: 0 })
        return
      }

      gsap.set(targets, { opacity: 0, y: 40 })
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: root,
          start: 'top 80%',
          once: true,
        },
      })
    }, root)

    return () => ctx.revert()
  }, [selector])

  return ref
}

import { useEffect, useRef } from 'react'

// A one-time reveal needs no scroll listener or synchronous layout measurement.
export function useScrollReveal<T extends HTMLElement>(selector = '[data-reveal]') {
  const ref = useRef<T>(null)

  useEffect(() => {
    const root = ref.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const animations: Animation[] = []
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      if (root.contains(document.activeElement)) return
      root.querySelectorAll(selector).forEach((target, index) => {
        animations.push(target.animate(
          [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 900, delay: index * 120, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards' },
        ))
      })
    })
    observer.observe(root)
    return () => {
      observer.disconnect()
      animations.forEach(animation => animation.cancel())
    }
  }, [selector])

  return ref
}

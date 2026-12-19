import { useEffect, useRef } from 'react'

// Keep CSS animations at their current position while the section is offscreen.
export function usePauseOffscreen<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      element.classList.toggle('motion-paused', !entry.isIntersecting)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return ref
}

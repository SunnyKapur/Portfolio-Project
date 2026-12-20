import { useEffect, useState, type RefObject } from 'react'

// Start loading shortly before the section enters view, then keep it loaded.
export function useNearViewport(ref: RefObject<Element | null>) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setReady(true)
      observer.disconnect()
    }, { rootMargin: '500px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])
  return ready
}

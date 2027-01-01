import { useRef } from 'react'
import gsap from 'gsap'

// Attaches a subtle "magnetic" pull-toward-cursor effect to whatever
// element the returned ref is placed on.
export function useMagnetic<T extends HTMLElement>(strength = 0.35) {
  const ref = useRef<T>(null)

  const onMouseMove = (event: React.MouseEvent<T>) => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    const relX = event.clientX - (rect.left + rect.width / 2)
    const relY = event.clientY - (rect.top + rect.height / 2)

    gsap.to(el, {
      overwrite: 'auto',
      x: Math.max(-4, Math.min(4, relX * strength)),
      y: Math.max(-3, Math.min(3, relY * strength)),
      duration: 0.6,
      ease: 'power3.out',
    })
  }

  const onMouseLeave = () => {
    const el = ref.current
    if (!el) return
    gsap.to(el, { overwrite: 'auto', x: 0, y: 0, duration: 0.3, ease: 'power3.out' })
  }

  return { ref, onMouseMove, onMouseLeave }
}

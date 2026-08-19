import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], input, textarea'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const supportsHover = window.matchMedia('(pointer: fine)').matches
    if (!supportsHover) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const moveDot = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3.out' })
    const moveDotY = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3.out' })
    const moveRing = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3.out' })
    const moveRingY = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3.out' })

    const onMove = (event: PointerEvent) => {
      moveDot(event.clientX)
      moveDotY(event.clientY)
      moveRing(event.clientX)
      moveRingY(event.clientY)
    }

    // Delegated on document (pointerover/out bubble, unlike pointerenter/leave)
    // so newly-routed-in pages' links/buttons are covered without re-querying
    // the DOM — a fixed querySelectorAll snapshot would miss anything that
    // appears after client-side navigation.
    const onPointerOver = (event: PointerEvent) => {
      if ((event.target as HTMLElement | null)?.closest(INTERACTIVE_SELECTOR)) {
        gsap.to(ring, { scale: 1.8, opacity: 0.5, duration: 0.3 })
      }
    }

    const onPointerOut = (event: PointerEvent) => {
      const related = event.relatedTarget as HTMLElement | null
      if (related?.closest(INTERACTIVE_SELECTOR)) return
      if ((event.target as HTMLElement | null)?.closest(INTERACTIVE_SELECTOR)) {
        gsap.to(ring, { scale: 1, opacity: 1, duration: 0.3 })
      }
    }

    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerover', onPointerOver)
    document.addEventListener('pointerout', onPointerOut)

    document.documentElement.classList.add('cursor-none-custom')

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onPointerOver)
      document.removeEventListener('pointerout', onPointerOut)
      document.documentElement.classList.remove('cursor-none-custom')
    }
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-999 hidden md:block">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent"
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
      />
    </div>
  )
}

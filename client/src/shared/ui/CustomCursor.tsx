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

    const onEnterInteractive = () => gsap.to(ring, { scale: 1.8, opacity: 0.5, duration: 0.3 })
    const onLeaveInteractive = () => gsap.to(ring, { scale: 1, opacity: 1, duration: 0.3 })

    window.addEventListener('pointermove', onMove)

    const interactiveEls = document.querySelectorAll(INTERACTIVE_SELECTOR)
    interactiveEls.forEach((el) => {
      el.addEventListener('pointerenter', onEnterInteractive)
      el.addEventListener('pointerleave', onLeaveInteractive)
    })

    document.documentElement.classList.add('cursor-none-custom')

    return () => {
      window.removeEventListener('pointermove', onMove)
      interactiveEls.forEach((el) => {
        el.removeEventListener('pointerenter', onEnterInteractive)
        el.removeEventListener('pointerleave', onLeaveInteractive)
      })
      document.documentElement.classList.remove('cursor-none-custom')
    }
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[999] hidden md:block">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--color-accent)]"
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-accent)]"
      />
    </div>
  )
}

import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { markAppReady } from '@/shared/lib/appReady'

export function Preloader() {
  const [visible, setVisible] = useState(true)
  const rootRef = useRef<HTMLDivElement>(null)
  const countRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      markAppReady()
      setVisible(false)
      return
    }

    const root = rootRef.current
    const countEl = countRef.current
    const barEl = barRef.current
    if (!root || !countEl || !barEl) return

    const counter = { value: 0 }
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(root, {
          yPercent: -100,
          duration: 0.7,
          ease: 'power4.inOut',
          onComplete: () => {
            markAppReady()
            setVisible(false)
          },
        })
      },
    })

    tl.to(counter, {
      value: 100,
      duration: 1.4,
      ease: 'power2.inOut',
      onUpdate: () => {
        const rounded = Math.round(counter.value)
        countEl.textContent = rounded.toString().padStart(3, '0')
        barEl.style.transform = `scaleX(${rounded / 100})`
      },
    })

    return () => {
      tl.kill()
    }
  }, [])

  if (!visible) return null

  return (
    <div ref={rootRef} className="fixed inset-0 z-1000 flex items-end justify-between bg-bg p-8 sm:p-12">
      <div className="absolute inset-x-8 bottom-24 h-px bg-border sm:inset-x-12 sm:bottom-32">
        <div ref={barRef} className="h-full w-full origin-left scale-x-0 bg-text" />
      </div>

      <span className="text-sm uppercase tracking-[0.3em] text-text-muted">Loading</span>
      <span ref={countRef} className="font-mono text-6xl font-semibold tabular-nums sm:text-8xl">
        000
      </span>
    </div>
  )
}

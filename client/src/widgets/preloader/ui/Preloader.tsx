import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import SplitType from 'split-type'
import { markAppReady } from '@/shared/lib/appReady'
import { Starfield } from '@/shared/ui/Starfield'
import { siteConfig } from '@/shared/config/site'

export function Preloader() {
  const [visible, setVisible] = useState(true)
  const rootRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLSpanElement>(null)
  const loadingRef = useRef<HTMLSpanElement>(null)
  const countRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || window.location.pathname !== '/') {
      markAppReady()
      setVisible(false)
      return
    }

    const root = rootRef.current
    const nameEl = nameRef.current
    const loadingEl = loadingRef.current
    const countEl = countRef.current
    const barEl = barRef.current
    if (!root || !nameEl || !loadingEl || !countEl || !barEl) return

    // Same char-by-char reveal as the Hero headline (SplitType, yPercent
    // 120 -> 0), so the preloader's intro and the Hero's own entrance read
    // as one consistent motion language instead of two different styles.
    const nameSplit = new SplitType(nameEl, { types: 'chars', tagName: 'span' })
    const loadingSplit = new SplitType(loadingEl, { types: 'chars', tagName: 'span' })
    gsap.set([nameSplit.chars, loadingSplit.chars], { yPercent: 120, opacity: 0 })

    const counter = { value: 0 }
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(root, {
          yPercent: -100,
          duration: 0.32,
          ease: 'power4.inOut',
          onComplete: () => {
            markAppReady()
            setVisible(false)
          },
        })
      },
    })

    tl.to(nameSplit.chars, { yPercent: 0, opacity: 1, duration: 0.45, stagger: 0.014, ease: 'power4.out' }).to(
      loadingSplit.chars,
      { yPercent: 0, opacity: 1, duration: 0.28, stagger: 0.01, ease: 'power4.out' },
      0.1,
    )

    // Run the decorative counter alongside the text so it adds no delay.
    tl.to(
      counter,
      {
        value: 100,
        duration: 0.46,
        ease: 'power2.inOut',
        onUpdate: () => {
          const rounded = Math.round(counter.value)
          countEl.textContent = rounded.toString().padStart(3, '0')
          barEl.style.transform = `scaleX(${rounded / 100})`
        },
      },
      0.1,
    )

    return () => {
      tl.kill()
      nameSplit.revert()
      loadingSplit.revert()
    }
  }, [])

  if (!visible) return null

  return (
    <div
      ref={rootRef}
      data-theme="dark"
      className="fixed inset-0 z-1000 flex items-end justify-between overflow-hidden bg-bg p-8 sm:p-12"
    >
      {/* Pinned dark regardless of the site-wide theme toggle — same reason
          as RootLayout's home backdrop: the Starfield here is white dots,
          which would disappear against light theme's near-white bg. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Starfield count={60} />
        <div className="animate-float-blob absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-deep opacity-30 blur-3xl" />
      </div>

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span ref={nameRef} className="text-4xl font-semibold tracking-tight text-accent sm:text-6xl">
          {siteConfig.name}
        </span>
      </div>

      <div className="absolute inset-x-8 bottom-24 h-px bg-border sm:inset-x-12 sm:bottom-32">
        <div ref={barRef} className="h-full w-full origin-left scale-x-0 bg-accent-deep" />
      </div>

      <span ref={loadingRef} className="relative text-sm uppercase tracking-[0.3em] text-text-muted">
        Loading
      </span>
      <span ref={countRef} className="relative font-mono text-6xl font-semibold tabular-nums text-accent-deep sm:text-8xl">
        000
      </span>
    </div>
  )
}

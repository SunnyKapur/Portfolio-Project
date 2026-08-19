import { useRef } from 'react'
import gsap from 'gsap'
import { siteConfig } from '@/shared/config/site'

export function HeroVisual() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const tilt = useRef<{ x: gsap.QuickToFunc; y: gsap.QuickToFunc } | null>(null)
  const glowPos = useRef<{ x: gsap.QuickToFunc; y: gsap.QuickToFunc } | null>(null)

  function ensureQuick() {
    const photo = photoRef.current
    const glow = glowRef.current
    if (!tilt.current && photo) {
      tilt.current = {
        x: gsap.quickTo(photo, 'rotateY', { duration: 0.6, ease: 'power3.out' }),
        y: gsap.quickTo(photo, 'rotateX', { duration: 0.6, ease: 'power3.out' }),
      }
    }
    if (!glowPos.current && glow) {
      glowPos.current = {
        x: gsap.quickTo(glow, '--mx', { duration: 0.35, ease: 'power3.out' }),
        y: gsap.quickTo(glow, '--my', { duration: 0.35, ease: 'power3.out' }),
      }
    }
    return { tilt: tilt.current, glowPos: glowPos.current }
  }

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const wrap = wrapRef.current
    const { tilt: tiltSetter, glowPos: glowSetter } = ensureQuick()
    if (!wrap) return

    const rect = wrap.getBoundingClientRect()
    const relX = (event.clientX - rect.left) / rect.width - 0.5
    const relY = (event.clientY - rect.top) / rect.height - 0.5

    tiltSetter?.x(relX * 16)
    tiltSetter?.y(relY * -16)
    glowSetter?.x(((event.clientX - rect.left) / rect.width) * 100)
    glowSetter?.y(((event.clientY - rect.top) / rect.height) * 100)
  }

  function handleMouseLeave() {
    const { tilt: tiltSetter } = ensureQuick()
    tiltSetter?.x(0)
    tiltSetter?.y(0)
  }

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative mx-auto aspect-square w-full max-w-sm"
      style={{ perspective: '900px' }}
    >
      {/* Soft ambient glow behind the image — the image already carries its own neon ring, so no extra frame on top of it */}
      <div
        aria-hidden
        className="animate-float-blob absolute -inset-6 rounded-full opacity-30 blur-3xl"
        style={{ background: 'var(--gradient-primary)' }}
      />

      {/*
        The outward glow lives on THIS wrapper (no overflow-hidden here) —
        putting box-shadow and overflow-hidden on the same element clips the
        shadow to the box, so it can only ever look like it's spreading
        inward. photoRef (below) owns overflow-hidden for clipping the image
        and the sweep animation instead.
      */}
      <div
        className="relative h-full w-full rounded-2xl shadow-[0_0_0_0_rgba(255,255,255,0)] transition-shadow duration-500 will-change-transform group-hover:shadow-[0_0_50px_14px_rgba(255,255,255,0.28)]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div ref={photoRef} className="relative h-full w-full overflow-hidden rounded-2xl ring-1 ring-white/10">
          <img
            src={siteConfig.avatarUrl}
            alt={siteConfig.name}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Light that spreads out from wherever the cursor is, on hover */}
          <div
            ref={glowRef}
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-100"
            style={
              {
                background: 'radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,0.9), transparent 45%)',
                '--mx': '50%',
                '--my': '50%',
              } as React.CSSProperties
            }
          />

          {/* A light band that sweeps side to side across the card on hover */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/40 to-transparent opacity-0 transition-[transform,opacity] duration-1000 ease-out group-hover:translate-x-[250%] group-hover:opacity-100"
          />
        </div>
      </div>
    </div>
  )
}

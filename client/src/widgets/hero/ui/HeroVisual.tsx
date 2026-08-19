import { useRef } from 'react'
import gsap from 'gsap'
import { siteConfig } from '@/shared/config/site'

export function HeroVisual() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)
  const quick = useRef<{ x: gsap.QuickToFunc; y: gsap.QuickToFunc } | null>(null)

  function ensureQuick() {
    const el = photoRef.current
    if (!quick.current && el) {
      quick.current = {
        x: gsap.quickTo(el, 'rotateY', { duration: 0.6, ease: 'power3.out' }),
        y: gsap.quickTo(el, 'rotateX', { duration: 0.6, ease: 'power3.out' }),
      }
    }
    return quick.current
  }

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const wrap = wrapRef.current
    const setter = ensureQuick()
    if (!wrap || !setter) return

    const rect = wrap.getBoundingClientRect()
    const relX = (event.clientX - rect.left) / rect.width - 0.5
    const relY = (event.clientY - rect.top) / rect.height - 0.5

    setter.x(relX * 16)
    setter.y(relY * -16)
  }

  function handleMouseLeave() {
    const setter = ensureQuick()
    setter?.x(0)
    setter?.y(0)
  }

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto aspect-square w-full max-w-sm"
      style={{ perspective: '900px' }}
    >
      <div
        aria-hidden
        className="animate-float-blob absolute inset-0 rounded-full opacity-60 blur-2xl"
        style={{ background: 'var(--gradient-primary)' }}
      />
      <div
        ref={photoRef}
        className="relative h-full w-full overflow-hidden rounded-full border border-border will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <img src={siteConfig.avatarUrl} alt={siteConfig.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/10" />
      </div>
    </div>
  )
}

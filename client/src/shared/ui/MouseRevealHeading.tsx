import { createElement, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react'
import gsap from 'gsap'

interface MouseRevealHeadingProps {
  children: ReactNode
  className?: string
  revealClassName?: string
  as?: ElementType
}

const SPOTLIGHT_MASK = 'radial-gradient(circle, black 0%, black 32%, rgba(0,0,0,0.55) 52%, transparent 72%)'

// Same feTurbulence noise as the page's `.bg-grain` overlay (index.css),
// reused here as a second mask layer so the reveal's edge is a rough,
// grainy texture instead of a clean gradient circle.
const GRAIN_MASK =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

const maskStyle: CSSProperties = {
  WebkitMaskImage: `${SPOTLIGHT_MASK}, ${GRAIN_MASK}`,
  maskImage: `${SPOTLIGHT_MASK}, ${GRAIN_MASK}`,
  WebkitMaskRepeat: 'no-repeat, repeat',
  maskRepeat: 'no-repeat, repeat',
  WebkitMaskSize: '340px 340px, 180px 180px',
  maskSize: '340px 340px, 180px 180px',
  WebkitMaskPosition: '-9999px -9999px, 0 0',
  maskPosition: '-9999px -9999px, 0 0',
  // The spotlight (layer 1) still tracks the cursor as before; intersecting
  // it with the noise (layer 2) is what gives the reveal its grainy edge —
  // only pixels both masks agree on stay visible.
  WebkitMaskComposite: 'source-in',
  maskComposite: 'intersect',
}

// Duplicates the heading and reveals the top (accent) copy only in a soft
// circular spotlight that follows the cursor, over the base (muted) copy.
export function MouseRevealHeading({ children, className = '', revealClassName = '', as = 'span' }: MouseRevealHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const revealRef = useRef<HTMLHeadingElement>(null)
  const pos = useRef({ x: -9999, y: -9999 })
  const quick = useRef<{ x: gsap.QuickToFunc; y: gsap.QuickToFunc } | null>(null)

  function applyMaskPosition() {
    const el = revealRef.current
    if (!el) return
    // Only the spotlight layer (1st) tracks the cursor — the grain layer
    // (2nd) stays put, since it's providing a texture, not a position.
    const value = `${pos.current.x}px ${pos.current.y}px, 0 0`
    el.style.maskPosition = value
    el.style.setProperty('-webkit-mask-position', value)
  }

  function ensureQuick() {
    if (quick.current) return quick.current
    quick.current = {
      x: gsap.quickTo(pos.current, 'x', { duration: 0.35, ease: 'power3.out', onUpdate: applyMaskPosition }),
      y: gsap.quickTo(pos.current, 'y', { duration: 0.35, ease: 'power3.out', onUpdate: applyMaskPosition }),
    }
    return quick.current
  }

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const container = containerRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()
    const { x, y } = ensureQuick()
    x(event.clientX - rect.left)
    y(event.clientY - rect.top)
  }

  function handleMouseLeave() {
    const { x, y } = ensureQuick()
    x(-9999)
    y(-9999)
  }

  return (
    <div ref={containerRef} className="relative" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <span className={className} aria-hidden>
        {children}
      </span>
      <span ref={revealRef} aria-hidden style={maskStyle} className={`pointer-events-none absolute inset-0 ${revealClassName}`}>
        {children}
      </span>
      {createElement(as, { className: 'sr-only' }, children)}
    </div>
  )
}

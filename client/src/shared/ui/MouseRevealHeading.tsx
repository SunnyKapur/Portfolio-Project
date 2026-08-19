import { createElement, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react'
import gsap from 'gsap'

interface MouseRevealHeadingProps {
  children: ReactNode
  className?: string
  revealClassName?: string
  as?: ElementType
}

const MASK_IMAGE = 'radial-gradient(circle, black 0%, black 32%, rgba(0,0,0,0.55) 52%, transparent 72%)'

const maskStyle: CSSProperties = {
  WebkitMaskImage: MASK_IMAGE,
  maskImage: MASK_IMAGE,
  WebkitMaskRepeat: 'no-repeat',
  maskRepeat: 'no-repeat',
  WebkitMaskSize: '340px 340px',
  maskSize: '340px 340px',
  WebkitMaskPosition: '-9999px -9999px',
  maskPosition: '-9999px -9999px',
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
    const value = `${pos.current.x}px ${pos.current.y}px`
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

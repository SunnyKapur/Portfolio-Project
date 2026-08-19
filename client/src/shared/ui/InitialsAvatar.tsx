import { useRef, type HTMLAttributes } from 'react'
import { getInitials } from '@/shared/lib/getInitials'

interface InitialsAvatarProps extends HTMLAttributes<HTMLDivElement> {
  name: string
  className?: string
  textClassName?: string
}

// A clean, reliable stand-in for a profile photo: gradient + grain +
// initials, with a soft light that spreads out from the cursor on hover.
// No dependency on source-photo quality.
export function InitialsAvatar({ name, className = '', textClassName = 'text-3xl', ...rest }: InitialsAvatarProps) {
  const glowRef = useRef<HTMLDivElement>(null)

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const el = glowRef.current
    if (!el) return
    const rect = event.currentTarget.getBoundingClientRect()
    el.style.setProperty('--mx', `${((event.clientX - rect.left) / rect.width) * 100}%`)
    el.style.setProperty('--my', `${((event.clientY - rect.top) / rect.height) * 100}%`)
  }

  return (
    <div
      {...rest}
      onMouseMove={handleMouseMove}
      className={`group relative flex items-center justify-center overflow-hidden bg-surface ${className}`}
    >
      <div aria-hidden className="absolute inset-0 opacity-25" style={{ background: 'var(--gradient-primary)' }} />
      <div aria-hidden className="bg-grain absolute inset-0 opacity-[0.06]" />
      <div
        ref={glowRef}
        aria-hidden
        className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: 'radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.55), transparent 55%)',
        }}
      />
      <span className={`text-gradient relative font-semibold tracking-tight ${textClassName}`}>{getInitials(name)}</span>
    </div>
  )
}

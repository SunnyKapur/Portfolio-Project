import type { PropsWithChildren } from 'react'
import { useMagnetic } from '@/shared/lib/hooks/useMagnetic'

interface MagneticButtonProps {
  href: string
  className?: string
}

export function MagneticButton({ href, className = '', children }: PropsWithChildren<MagneticButtonProps>) {
  const { ref, onMouseMove, onMouseLeave } = useMagnetic<HTMLAnchorElement>()

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm font-medium text-white will-change-transform ${className}`}
      style={{ background: 'var(--gradient-primary)' }}
    >
      {children}
    </a>
  )
}

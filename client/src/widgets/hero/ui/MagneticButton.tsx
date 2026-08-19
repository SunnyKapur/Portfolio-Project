import type { PropsWithChildren } from 'react'
import { Link } from 'react-router-dom'
import { useMagnetic } from '@/shared/lib/hooks/useMagnetic'

interface MagneticButtonProps {
  href: string
  className?: string
}

export function MagneticButton({ href, className = '', children }: PropsWithChildren<MagneticButtonProps>) {
  const { ref, onMouseMove, onMouseLeave } = useMagnetic<HTMLAnchorElement>()

  return (
    <Link
      ref={ref}
      to={href}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm font-medium text-white will-change-transform ${className}`}
      style={{ background: 'var(--gradient-primary)' }}
    >
      {children}
    </Link>
  )
}

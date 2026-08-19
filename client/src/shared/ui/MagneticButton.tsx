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
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-accent-deep px-8 py-3.5 text-sm font-medium text-white shadow-[0_0_0_0_rgba(91,33,182,0)] transition-[background-color,box-shadow] duration-500 will-change-transform hover:bg-accent-deep-hover hover:shadow-[0_0_36px_6px_rgba(91,33,182,0.5)] ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2 transition-transform duration-300 group-hover:scale-105">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-700 ease-out group-hover:translate-x-full"
        style={{ clipPath: 'polygon(0 0, 30% 0, 0% 100%, 0 100%)' }}
      />
    </Link>
  )
}

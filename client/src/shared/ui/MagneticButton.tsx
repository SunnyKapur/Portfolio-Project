import type { PropsWithChildren } from 'react'
import { Link } from 'react-router-dom'
import { useMagnetic } from '@/shared/lib/hooks/useMagnetic'

interface MagneticButtonProps {
  href: string
  className?: string
  // For a real file (e.g. a resume PDF) rather than an internal route —
  // renders a plain <a download> instead of a router <Link>, since Link
  // would try to client-side-navigate to it instead of downloading it.
  download?: boolean | string
}

export function MagneticButton({ href, className = '', download, children }: PropsWithChildren<MagneticButtonProps>) {
  const { ref, onMouseMove, onMouseLeave } = useMagnetic<HTMLAnchorElement>()
  const sharedClassName = `group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-accent-deep px-8 py-3.5 text-sm font-medium text-white shadow-[0_0_22px_2px_rgba(91,33,182,0.4)] transition-[background-color,box-shadow] duration-500 will-change-transform hover:bg-accent-deep-hover hover:shadow-[0_0_40px_8px_rgba(91,33,182,0.65)] ${className}`

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2 transition-transform duration-300 group-hover:scale-105">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-700 ease-out group-hover:translate-x-full"
        style={{ clipPath: 'polygon(0 0, 30% 0, 0% 100%, 0 100%)' }}
      />
    </>
  )

  if (download) {
    return (
      <a ref={ref} href={href} download={download} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave} className={sharedClassName}>
        {content}
      </a>
    )
  }

  return (
    <Link ref={ref} to={href} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave} className={sharedClassName}>
      {content}
    </Link>
  )
}

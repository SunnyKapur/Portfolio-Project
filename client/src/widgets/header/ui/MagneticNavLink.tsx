import { NavLink } from 'react-router-dom'
import { useMagnetic } from '@/shared/lib/hooks/useMagnetic'
import type { navItems } from '@/shared/config/site'

interface MagneticNavLinkProps {
  item: (typeof navItems)[number]
}

export function MagneticNavLink({ item }: MagneticNavLinkProps) {
  const { ref, onMouseMove, onMouseLeave } = useMagnetic<HTMLAnchorElement>(0.3)

  return (
    <NavLink
      ref={ref}
      to={item.to}
      end={item.to === '/'}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={({ isActive }) =>
        `group relative inline-block text-sm font-medium will-change-transform ${
          isActive ? 'text-text' : 'text-text-muted'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span className="relative block h-[1.1em] overflow-hidden">
            <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
              {item.label}
            </span>
            <span
              aria-hidden
              className="absolute left-0 top-full block text-accent transition-transform duration-300 ease-out group-hover:-translate-y-full"
            >
              {item.label}
            </span>
          </span>
          <span
            aria-hidden
            className="absolute -bottom-1 left-0 h-px w-full origin-left bg-accent transition-transform duration-300"
            style={{ transform: isActive ? 'scaleX(1)' : 'scaleX(0)' }}
          />
        </>
      )}
    </NavLink>
  )
}

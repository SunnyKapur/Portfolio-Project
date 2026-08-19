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
        `relative inline-block text-sm font-medium transition-colors will-change-transform ${
          isActive ? 'text-[var(--color-text)]' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
        }`
      }
    >
      {({ isActive }) => (
        <>
          {item.label}
          <span
            aria-hidden
            className="absolute -bottom-1 left-0 h-px w-full origin-left bg-[var(--color-accent)] transition-transform duration-300"
            style={{ transform: isActive ? 'scaleX(1)' : 'scaleX(0)' }}
          />
        </>
      )}
    </NavLink>
  )
}

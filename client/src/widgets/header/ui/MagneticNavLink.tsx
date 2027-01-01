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
          {/* h-[1.35em], not h-[1.1em] — 1.1em clipped the descender off any
              label with a "j"/"g"/"y"/"p" (e.g. "Projects" read as
              "Proiects" with its j's hook cut off by this wrapper's own
              overflow-hidden), since a font's descender extends well
              below its cap-height and 1.1em wasn't enough room for it. */}
          <span className="relative block h-[1.35em] overflow-hidden">
            <span className="block motion-safe:transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-full motion-reduce:group-hover:underline">
              {item.label}
            </span>
            <span
              aria-hidden
              className="absolute left-0 top-full block text-accent motion-safe:transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-full"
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

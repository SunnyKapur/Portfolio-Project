import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ThemeToggle } from '@/features/theme-toggle/ui/ThemeToggle'
import { Container } from '@/shared/ui/Container'
import { useScrollDirection } from '@/shared/lib/hooks/useScrollDirection'
import { navItems, siteConfig } from '@/shared/config/site'
import { MagneticNavLink } from './MagneticNavLink'
import { MobileMenu } from './MobileMenu'

export function Header() {
  const { scrolled, hidden } = useScrollDirection()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-[transform,background-color,border-color] duration-500 ${
          scrolled ? 'border-b border-[var(--color-border)] bg-[var(--color-bg)]/80 backdrop-blur-md' : 'border-b border-transparent'
        } ${hidden ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <Container className="flex items-center justify-between py-4">
          <Link to="/" className="text-sm font-semibold tracking-tight">
            {siteConfig.name}
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <MagneticNavLink key={item.to} item={item} />
            ))}
            <ThemeToggle />
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="relative z-[999] flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span
              className="h-px w-5 bg-[var(--color-text)] transition-transform duration-300"
              style={menuOpen ? { transform: 'translateY(3.5px) rotate(45deg)' } : undefined}
            />
            <span
              className="h-px w-5 bg-[var(--color-text)] transition-transform duration-300"
              style={menuOpen ? { transform: 'translateY(-3.5px) rotate(-45deg)' } : undefined}
            />
          </button>
        </Container>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MagneticButton } from '@/shared/ui/MagneticButton'
import { Container } from '@/shared/ui/Container'
import { useScrollDirection } from '@/shared/lib/hooks/useScrollDirection'
import { navItems, siteConfig } from '@/shared/config/site'
import { MagneticNavLink } from './MagneticNavLink'
import { MobileMenu } from './MobileMenu'
import { followLight } from '@/shared/motion/followLight'
import { warmMenuPages } from '@/app/router/pageModules'

export function Header({ onDarkBackdrop = false }: { onDarkBackdrop?: boolean }) {
  const { scrolled, hidden } = useScrollDirection()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header
        data-theme={onDarkBackdrop && !scrolled ? 'dark' : undefined}
        className={`sticky top-4 z-50 motion-safe:transition-transform duration-500 has-[:focus-visible]:translate-y-0 ${hidden ? '-translate-y-[calc(100%+2rem)]' : 'translate-y-0'}`}
      >
        <Container>
          <div
            onPointerMove={followLight}
            className={`liquid-nav mx-auto flex max-w-4xl items-center justify-between rounded-full border border-border bg-bg-elevated/85 px-5 py-2.5 text-text backdrop-blur-md transition-colors duration-300 ${
              scrolled ? 'shadow-lg shadow-black/20' : 'shadow-none'
            }`}
          >
            <Link to="/" className="inline-flex items-center gap-2.5 font-display text-base font-bold tracking-tight">
              <img src="/favicon.svg?v=3" alt="" width={32} height={32} />
              {siteConfig.name}
            </Link>

            <nav className="hidden items-center gap-7 md:flex">
              {navItems.map((item) => (
                <MagneticNavLink key={item.to} item={item} />
              ))}
            </nav>

            <div className="hidden items-center gap-3 md:flex">
              <MagneticButton href="/contact" className="px-5 py-2 text-xs">
                Let's talk
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(true)
                warmMenuPages()
              }}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-haspopup="dialog"
              aria-controls="mobile-menu"
              className="relative z-999 inline-flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-full border border-border text-text transition-colors hover:border-accent hover:text-accent md:hidden"
            >
              <span
                className="h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]"
                style={menuOpen ? { transform: 'translateY(8px) rotate(45deg)' } : undefined}
              />
              <span
                className="h-0.5 w-5 rounded-full bg-current transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]"
                style={menuOpen ? { opacity: 0, transform: 'scaleX(0)' } : undefined}
              />
              <span
                className="h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]"
                style={menuOpen ? { transform: 'translateY(-8px) rotate(-45deg)' } : undefined}
              />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}

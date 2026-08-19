import { Link, NavLink, Outlet } from 'react-router-dom'
import { ThemeToggle } from '@/features/theme-toggle/ui/ThemeToggle'
import { Container } from '@/shared/ui/Container'
import { CustomCursor } from '@/shared/ui/CustomCursor'
import { navItems, siteConfig } from '@/shared/config/site'
import { useSmoothScroll } from '@/shared/lib/hooks/useSmoothScroll'

// Temporary minimal shell for wiring up routing/redux/theme.
// Replaced by the animated widgets/header + widgets/footer in a later step.
export function RootLayout() {
  useSmoothScroll()

  return (
    <div className="flex min-h-screen flex-col">
      <div aria-hidden className="bg-grain pointer-events-none fixed inset-0 z-[1] opacity-[0.03] mix-blend-overlay" />
      <CustomCursor />
      <header className="border-b border-[var(--color-border)]">
        <Container className="flex items-center justify-between py-4">
          <Link to="/" className="font-semibold">
            {siteConfig.name}
          </Link>
          <nav className="flex items-center gap-6">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-sm transition-colors ${isActive ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <ThemeToggle />
          </nav>
        </Container>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-[var(--color-border)] py-6">
        <Container className="text-sm text-[var(--color-text-muted)]">
          © {new Date().getFullYear()} {siteConfig.name}
        </Container>
      </footer>
    </div>
  )
}

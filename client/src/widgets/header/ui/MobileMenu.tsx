import { useLayoutEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import gsap from 'gsap'
import { navItems, siteConfig } from '@/shared/config/site'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const rootRef = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || !open) return
    root.showModal()
    const desktop = window.matchMedia('(min-width: 768px)')
    const closeOnDesktop = () => {
      if (desktop.matches) root.close()
    }
    desktop.addEventListener('change', closeOnDesktop)

    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.fromTo(root, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' })
      gsap.fromTo(
        '[data-mobile-link]',
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, delay: 0.1, ease: 'power3.out' },
      )
    }, root)

    return () => {
      desktop.removeEventListener('change', closeOnDesktop)
      ctx.revert()
      root.close()
    }
  }, [open])

  return (
    <dialog
      id="mobile-menu"
      aria-label="Main navigation"
      onClose={onClose}
      ref={rootRef}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col items-center justify-center-safe overflow-y-auto overscroll-contain bg-bg py-20 text-text open:flex"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close menu"
        className="absolute right-6 top-6 flex h-9 w-9 items-center justify-center"
      >
        <span className="absolute h-px w-5 rotate-45 bg-text" />
        <span className="absolute h-px w-5 -rotate-45 bg-text" />
      </button>

      <nav className="flex flex-col items-center gap-6 font-display tracking-tight">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            data-mobile-link
            to={item.to}
            end={item.to === '/'}
            onClick={onClose}
            className={({ isActive }) =>
              `text-3xl font-semibold ${isActive ? 'text-accent' : 'text-text'}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <a data-mobile-link href={siteConfig.resumeUrl} download={siteConfig.resumeFilename}
        onClick={onClose} className="mt-8 inline-flex min-h-12 items-center gap-3 border-t border-border px-4 pt-3 text-base font-medium text-accent-deep">
        Download résumé <span aria-hidden>↓</span>
      </a>
    </dialog>
  )
}

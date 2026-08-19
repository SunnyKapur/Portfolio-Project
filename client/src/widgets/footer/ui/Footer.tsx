import { Container } from '@/shared/ui/Container'
import { useMagnetic } from '@/shared/lib/hooks/useMagnetic'
import { siteConfig } from '@/shared/config/site'
import { MagneticButton } from '@/widgets/hero/ui/MagneticButton'

const socialLinks = [
  { label: 'GitHub', href: siteConfig.socials.github },
  { label: 'LinkedIn', href: siteConfig.socials.linkedin },
  { label: 'Twitter', href: siteConfig.socials.twitter },
]

function SocialLink({ label, href }: { label: string; href: string }) {
  const { ref, onMouseMove, onMouseLeave } = useMagnetic<HTMLAnchorElement>(0.4)

  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noreferrer"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="inline-block text-sm text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
    >
      {label}
    </a>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)]">
      <Container className="py-24">
        <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)]">Got a project in mind?</p>
        <div className="mt-6 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 className="max-w-xl text-4xl font-semibold leading-tight sm:text-5xl">
            Let's build something worth shipping.
          </h2>
          <MagneticButton href="/contact" className="shrink-0">
            Start a conversation
          </MagneticButton>
        </div>
      </Container>

      <Container className="flex flex-col items-center justify-between gap-4 border-t border-[var(--color-border)] py-6 text-sm text-[var(--color-text-muted)] sm:flex-row">
        <span>
          © {new Date().getFullYear()} {siteConfig.name}
        </span>
        <div className="flex items-center gap-6">
          {socialLinks.map((social) => (
            <SocialLink key={social.label} {...social} />
          ))}
        </div>
      </Container>
    </footer>
  )
}

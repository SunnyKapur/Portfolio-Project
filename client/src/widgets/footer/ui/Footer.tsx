import { AvatarThumbnail } from '@/shared/ui/Avatar'
import { Container } from '@/shared/ui/Container'
import { MouseRevealHeading } from '@/shared/ui/MouseRevealHeading'
import { useMagnetic } from '@/shared/lib/hooks/useMagnetic'
import { useHydrated } from '@/shared/lib/hooks/useHydrated'
import { siteConfig } from '@/shared/config/site'
import { MagneticButton } from '@/shared/ui/MagneticButton'

const socialLinks = [
  { label: 'GitHub', href: siteConfig.socials.github },
  { label: 'LinkedIn', href: siteConfig.socials.linkedin },
  { label: 'Email', href: `mailto:${siteConfig.email}` },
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
      className="inline-block text-sm text-text-muted transition-colors hover:text-text"
    >
      {label}
    </a>
  )
}

export function Footer({ showInvitation = true }: { showInvitation?: boolean }) {
  const hydrated = useHydrated()
  return (
    <footer className="border-t border-border">
      {showInvitation && <Container className="py-24">
        <p className="text-sm uppercase tracking-[0.3em] text-text-muted">Got a project in mind?</p>
        <div className="mt-6 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <MouseRevealHeading
            className="block max-w-xl font-display text-4xl font-semibold leading-tight tracking-tight text-text-muted sm:text-5xl"
            revealClassName="max-w-xl font-display text-4xl font-semibold leading-tight tracking-tight text-accent-deep sm:text-5xl"
          >
            Let's build something worth shipping.
          </MouseRevealHeading>
          <MagneticButton href="/contact" className="shrink-0">
            Start a conversation
          </MagneticButton>
        </div>
      </Container>}

      <Container className="flex flex-col items-center justify-between gap-4 border-t border-border py-6 text-sm text-text-muted sm:flex-row">
        <span className="inline-flex items-center gap-3">
          <AvatarThumbnail alt="" className="size-10 ring-1 ring-violet-300 ring-offset-2 ring-offset-bg" />
          © {hydrated && new Date().getFullYear()} {siteConfig.name}
        </span>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
          <a href={siteConfig.resumeUrl} download={siteConfig.resumeFilename} className="text-text-muted hover:text-text hover:underline">Résumé</a>
          {socialLinks.map((social) => (
            <SocialLink key={social.label} {...social} />
          ))}
        </div>
      </Container>
    </footer>
  )
}

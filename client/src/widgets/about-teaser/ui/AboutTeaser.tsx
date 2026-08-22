import { Link } from 'react-router-dom'
import { Section } from '@/shared/ui/Section'
import { useScrollReveal } from '@/shared/lib/hooks/useScrollReveal'
import { siteConfig } from '@/shared/config/site'

export function AboutTeaser() {
  const rootRef = useScrollReveal<HTMLDivElement>()

  return (
    <Section data-theme="dark" className="bg-bg">
      <div ref={rootRef} className="grid gap-10 md:grid-cols-[0.4fr_0.6fr] md:gap-16">
        <div data-reveal>
          <div className="h-24 w-24 overflow-hidden rounded-full border border-border">
            <img
              src={siteConfig.avatarUrl}
              alt={siteConfig.name}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
              style={{ transform: 'scale(2.6)', transformOrigin: '50% 38%' }}
            />
          </div>
          <p className="mt-4 text-sm uppercase tracking-[0.3em] text-text-muted">About</p>
        </div>

        <div>
          <p data-reveal className="text-balance text-2xl font-medium leading-snug text-text sm:text-3xl">
            {siteConfig.tagline} Currently building production MERN apps at HighLeap Media, plus Flutter mobile apps
            on the side.
          </p>
          <Link
            data-reveal
            to="/about"
            className="mt-6 inline-block text-sm font-medium text-accent underline-offset-4 hover:underline"
          >
            More about me →
          </Link>
        </div>
      </div>
    </Section>
  )
}

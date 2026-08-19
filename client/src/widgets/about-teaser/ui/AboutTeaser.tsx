import { Link } from 'react-router-dom'
import { Section } from '@/shared/ui/Section'
import { useScrollReveal } from '@/shared/lib/hooks/useScrollReveal'
import { siteConfig } from '@/shared/config/site'

export function AboutTeaser() {
  const rootRef = useScrollReveal<HTMLDivElement>()

  return (
    <Section>
      <div ref={rootRef} className="grid gap-10 md:grid-cols-[0.4fr_0.6fr] md:gap-16">
        <div data-reveal>
          <img
            src={siteConfig.avatarUrl}
            alt={siteConfig.name}
            width={96}
            height={96}
            loading="lazy"
            className="h-24 w-24 rounded-full border border-border object-cover"
          />
          <p className="mt-4 text-sm uppercase tracking-[0.3em] text-text-muted">About</p>
        </div>

        <div>
          <p data-reveal className="text-balance text-2xl font-medium leading-snug sm:text-3xl">
            {siteConfig.tagline} I care about clean architecture, smooth motion, and shipping things that actually
            work — not just look good in a screenshot.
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

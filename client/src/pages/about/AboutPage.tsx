import { Section } from '@/shared/ui/Section'
import { HeroStats } from '@/widgets/hero/ui/HeroStats'
import { ExperienceTimeline } from '@/widgets/experience-timeline/ui/ExperienceTimeline'
import { SkillsGrid } from '@/widgets/skills-grid/ui/SkillsGrid'
import { MagneticButton } from '@/shared/ui/MagneticButton'
import { siteConfig } from '@/shared/config/site'
import { experience } from '@/entities/experience/api/experience.data'
import { skills } from '@/entities/skill/api/skills.data'

export function AboutPage() {
  return (
    <>
      <Section>
        <div className="grid items-center gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          <div className="lg:col-start-2 lg:row-start-1">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-deep">
              About me
            </p>
            <h1 className="mt-3 text-5xl font-semibold tracking-[-0.06em] sm:text-6xl">
              {siteConfig.name}
            </h1>
            <p className="mt-2 text-text-muted">{siteConfig.role}</p>
            <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-text-muted sm:text-lg">
              {siteConfig.tagline} I've delivered live client projects{' '}
              <span className="text-highlight [text-shadow:0_0_16px_var(--color-highlight)]">end-to-end</span> —
              RESTful API design, JWT authentication, CI/CD pipelines, and cloud deployment on client-owned
              production domains — and I build cross-platform mobile apps with Flutter alongside the web work.
              Comfortable in Agile/Scrum teams, and I care as much about the empty states and error handling nobody
              asks for as I do about the feature itself.
            </p>

            <div className="mt-7 border-t border-border pt-5">
              <HeroStats />
            </div>

            <div className="mt-8">
              <MagneticButton href={siteConfig.resumeUrl} download>
                Download resume
              </MagneticButton>
            </div>
          </div>
          <div className="aspect-square w-full max-w-sm overflow-hidden rounded-3xl border border-border bg-surface shadow-(--shadow-soft) lg:col-start-1 lg:row-start-1">
            <img
              src={siteConfig.avatarUrl}
              alt={siteConfig.name}
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Section>

      <Section className="border-y border-border bg-bg-elevated">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          <h2 className="text-4xl font-semibold tracking-[-0.045em]">Experience</h2>
          <ExperienceTimeline entries={experience} />
        </div>
      </Section>

      <Section>
        <h2 className="text-4xl font-semibold tracking-[-0.045em]">Skills</h2>
        <div className="mt-8">
          <SkillsGrid skills={skills} />
        </div>
      </Section>
    </>
  )
}

export default AboutPage

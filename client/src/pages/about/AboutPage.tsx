import { Section } from '@/shared/ui/Section'
import { useScrollReveal } from '@/shared/lib/hooks/useScrollReveal'
import { HeroStats } from '@/widgets/hero/ui/HeroStats'
import { ExperienceTimeline } from '@/widgets/experience-timeline/ui/ExperienceTimeline'
import { SkillsGrid } from '@/widgets/skills-grid/ui/SkillsGrid'
import { MagneticButton } from '@/shared/ui/MagneticButton'
import { siteConfig } from '@/shared/config/site'
import { experience } from '@/entities/experience/api/experience.data'
import { skills } from '@/entities/skill/api/skills.data'

export function AboutPage() {
  const introRef = useScrollReveal<HTMLDivElement>()

  return (
    <>
      <Section>
        <div ref={introRef} className="grid gap-10 md:grid-cols-[auto_1fr] md:items-start md:gap-16">
          <div data-reveal className="h-28 w-28 overflow-hidden rounded-full border border-border md:h-36 md:w-36">
            <img
              src={siteConfig.avatarUrl}
              alt={siteConfig.name}
              decoding="async"
              className="h-full w-full object-cover"
              style={{ transform: 'scale(2.6)', transformOrigin: '50% 38%' }}
            />
          </div>

          <div>
            <p data-reveal className="text-sm uppercase tracking-[0.3em] text-text-muted">
              About me
            </p>
            <h1 data-reveal className="mt-4 text-4xl font-semibold sm:text-5xl">
              {siteConfig.name}
            </h1>
            <p data-reveal className="mt-2 text-text-muted">{siteConfig.role}</p>
            <p data-reveal className="mt-6 max-w-2xl text-lg text-text-muted">
              {siteConfig.tagline} I've delivered live client projects{' '}
              <span className="text-highlight [text-shadow:0_0_16px_var(--color-highlight)]">end-to-end</span> —
              RESTful API design, JWT authentication, CI/CD pipelines, and cloud deployment on client-owned
              production domains — and I build cross-platform mobile apps with Flutter alongside the web work.
              Comfortable in Agile/Scrum teams, and I care as much about the empty states and error handling nobody
              asks for as I do about the feature itself.
            </p>

            <div data-reveal className="mt-10">
              <HeroStats />
            </div>

            <div data-reveal className="mt-10">
              <MagneticButton href={siteConfig.resumeUrl} download>
                Download resume
              </MagneticButton>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <p className="text-sm uppercase tracking-[0.3em] text-text-muted">Experience</p>
        <div className="mt-8">
          <ExperienceTimeline entries={experience} />
        </div>
      </Section>

      <Section>
        <p className="text-sm uppercase tracking-[0.3em] text-text-muted">Skills</p>
        <div className="mt-8">
          <SkillsGrid skills={skills} />
        </div>
      </Section>
    </>
  )
}

export default AboutPage

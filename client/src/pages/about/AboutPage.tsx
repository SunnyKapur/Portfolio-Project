import { Section } from '@/shared/ui/Section'
import { HeroStats } from '@/widgets/hero/ui/HeroStats'
import { ExperienceTimeline } from '@/widgets/experience-timeline/ui/ExperienceTimeline'
import { SkillsGrid } from '@/widgets/skills-grid/ui/SkillsGrid'
import { MagneticButton } from '@/shared/ui/MagneticButton'
import { siteConfig } from '@/shared/config/site'
import { experience } from '@/entities/experience/api/experience.data'

const education = [
  { year: 2021, qualification: 'Graduation', institution: 'Ram Lakhan Singh Yadav College' },
  { year: 2017, qualification: 'Intermediate (Science)', institution: 'Inter Science College' },
  { year: 2015, qualification: 'Matriculation', institution: 'Moti Krishna Public School' },
]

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
              I build web applications with React, Node.js, Express and MongoDB. My projects include a newsroom
              publishing system, a college admissions portal and a live cricket scoreboard. I also build mobile
              apps with Flutter and Dart.
            </p>
            <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-text-muted">
              For GramSabha News, I split the JavaScript bundle and optimized image delivery. That brought
              Largest Contentful Paint (LCP) down from 13 seconds to 3.8 seconds.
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
          <SkillsGrid />
        </div>
      </Section>

      <Section className="border-y border-border bg-bg-elevated">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          <h2 className="text-4xl font-semibold tracking-[-0.045em]">Education</h2>
          <ol className="divide-y divide-border">
            {education.map(({ year, qualification, institution }) => (
              <li key={year} className="flex items-baseline gap-5 py-5 first:pt-0 last:pb-0 sm:gap-8">
                <time className="font-mono text-sm text-accent-deep">{year}</time>
                <div>
                  <h3 className="text-lg font-semibold">{qualification}</h3>
                  <p className="mt-1 text-sm text-text-muted">{institution} · 1st&nbsp;Division</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>
    </>
  )
}

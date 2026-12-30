import { useScrollReveal } from '@/shared/lib/hooks/useScrollReveal'
import type { ExperienceEntry } from '@/entities/experience/lib/experience.types'

interface ExperienceTimelineProps {
  entries: ExperienceEntry[]
}

export function ExperienceTimeline({ entries }: ExperienceTimelineProps) {
  const rootRef = useScrollReveal<HTMLDivElement>()

  return (
    <div ref={rootRef} className="career-track">
      {entries.map((entry) => (
        <article key={entry.id} data-reveal>
          <div className="career-meta">
            <strong>{entry.organization}</strong>
            <span>{entry.period}</span>
          </div>
          <h3>{entry.role}</h3>
          <p>{entry.summary ?? entry.description}</p>
          {entry.highlights && (
            <dl>
              {entry.highlights.map(({ value, label }) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          )}
        </article>
      ))}
    </div>
  )
}

import { useScrollReveal } from '@/shared/lib/hooks/useScrollReveal'
import type { ExperienceEntry } from '@/entities/experience/lib/experience.types'

interface ExperienceTimelineProps {
  entries: ExperienceEntry[]
}

// Echo the portrait's linework without implying a time series.
const strands = Array.from({ length: 17 }, (_, index) => {
  const t = index / 16
  return `M0 ${9 + t * 42} C120 ${80 - t * 40} 180 ${-14 + t * 96} 316 ${36 + t * 6}
    S490 ${-18 + t * 104} 640 ${31 - t * 28}`
})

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
            <div className="career-results">
              <dl>
                {entry.highlights.map(({ value, label }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value.split(/([+%−])/).map((part, i) =>
                      i % 2 ? <span key={i}>{part}</span> : part
                    )}</dd>
                  </div>
                ))}
              </dl>
              <svg viewBox="0 0 640 56" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="currentColor">
                {strands.map((d, index) => <path key={d} d={d} strokeOpacity={0.72 - index * 0.035} />)}
              </svg>
            </div>
          )}
        </article>
      ))}
    </div>
  )
}

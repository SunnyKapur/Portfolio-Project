import { useScrollReveal } from '@/shared/lib/hooks/useScrollReveal'
import type { ExperienceEntry } from '@/entities/experience/lib/experience.types'

interface ExperienceTimelineProps {
  entries: ExperienceEntry[]
}

export function ExperienceTimeline({ entries }: ExperienceTimelineProps) {
  const rootRef = useScrollReveal<HTMLDivElement>()

  return (
    <div ref={rootRef} className="relative border-l border-border pl-8">
      {entries.map((entry) => (
        <div key={entry.id} data-reveal className="relative pb-12 last:pb-0">
          <span className="absolute -left-[calc(2rem+4.5px)] top-1.5 h-2 w-2 rounded-full bg-accent" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted">{entry.period}</span>
          <h3 className="mt-2 text-xl font-semibold">{entry.role}</h3>
          <p className="text-sm text-text-muted">{entry.organization}</p>
          <p className="mt-3 max-w-xl text-text-muted">{entry.description}</p>
        </div>
      ))}
    </div>
  )
}

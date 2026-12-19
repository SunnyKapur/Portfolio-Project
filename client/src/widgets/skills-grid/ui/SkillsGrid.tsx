import { Link } from 'react-router-dom'
import { skills, type SkillCategory } from '@/entities/skill/api/skills.data'

const icons: Record<SkillCategory, string> = {
  Frontend: 'M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',
  Backend: 'M3 3h18v7H3zM3 14h18v7H3zM7 6.5h1M7 17.5h1',
  Testing: 'M9 3h6m-5 0v7L4 20a1 1 0 001 1h14a1 1 0 001-1l-6-10V3M8 14h8',
  Languages: 'M8 3H4v18h4M16 3h4v18h-4M14 7l-4 10',
  Mobile: 'M7 2h10a1 1 0 011 1v18a1 1 0 01-1 1H7a1 1 0 01-1-1V3a1 1 0 011-1zM11 18h2',
  Databases: 'M4 6a8 3 0 1016 0 8 3 0 10-16 0v12a8 3 0 0016 0V6M4 12a8 3 0 0016 0',
  'Cloud & DevOps': 'M7 19a5 5 0 01-1-10 7 7 0 0113 1 4.5 4.5 0 010 9z',
  'Architecture & AI': 'M12 2l10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5',
  Tools: 'M4 6l6 6-6 6m9 0h7',
}

const examples: Partial<Record<SkillCategory, { id: string; label: string }>> = {
  Frontend: { id: 'gramsabha-news-cms', label: 'GramSabha page speed' },
  Backend: { id: 'live-cricket-score', label: 'Live cricket updates' },
  Testing: { id: 'harishanti-medical-college', label: 'HariShanti API tests' },
}

export function SkillsGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {(Object.keys(skills) as SkillCategory[]).map((category) => {
        const example = examples[category]
        return (
          <div key={category} className="flex flex-col rounded-2xl border border-border bg-bg-elevated p-5 sm:p-6">
            <h3 className="flex items-center gap-3 text-lg font-semibold tracking-tight">
              <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
                strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0 text-accent">
                <path d={icons[category]} />
              </svg>
              {category}
            </h3>
            <p className="mt-3 text-sm leading-6 text-text-muted">{skills[category].join(', ')}</p>
            {example && (
              <Link to={`/projects/${example.id}`} className="mt-auto self-start pt-4 text-sm font-medium text-accent-deep underline-offset-4 hover:underline">
                {example.label} <span aria-hidden>→</span>
              </Link>
            )}
          </div>
        )
      })}
    </div>
  )
}

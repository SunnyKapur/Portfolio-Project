import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useNearViewport } from '@/shared/lib/hooks/useNearViewport'
import { skills, type SkillCategory } from '@/entities/skill/api/skills.data'
import { projects } from '@/entities/project/api/projects.data'
import { projectImageSrcSet } from '@/entities/project/lib/projectImage'
import { SkillArt } from './SkillArt'

const icons: Partial<Record<SkillCategory, string>> = {
  Frontend: 'M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',
  Backend: 'M3 3h18v7H3zM3 14h18v7H3zM7 6.5h1M7 17.5h1',
  Testing: 'M9 3h6m-5 0v7L4 20a1 1 0 001 1h14a1 1 0 001-1l-6-10V3M8 14h8',
}

const examples: Partial<Record<SkillCategory, { id: string; label: string }>> = {
  Frontend: { id: 'gramsabha-news-cms', label: 'GramSabha page speed' },
  Backend: { id: 'live-cricket-score', label: 'Live cricket updates' },
  Testing: { id: 'harishanti-medical-college', label: 'HariShanti API tests' },
}

export function SkillsGrid() {
  const deck = useRef<HTMLDivElement>(null)
  const showArt = useNearViewport(deck)
  return (
    <div className="skill-deck" ref={deck}>
      {(Object.keys(skills) as SkillCategory[]).map((category) => {
        const example = examples[category]
        const cover = example && projects.find(project => project.id === example.id)?.image
        return (
          <div key={category} className={cover ? 'skill-panel skill-example' : 'skill-panel'}>
            <h3 className="flex items-center gap-3 text-lg font-semibold tracking-tight">
              {cover && <img src={cover} srcSet={projectImageSrcSet(cover)} loading="lazy" alt=""
                sizes="(max-width: 639px) 95vw, (max-width: 959px) 48vw, 350px" />}
              {icons[category] && <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
                strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0 text-accent">
                <path d={icons[category]} />
              </svg>}
              {category}
              {!cover && (showArt
                ? <SkillArt category={category} />
                : <span aria-hidden className="skill-art aspect-[4/3]" />)}
            </h3>
            <p className="text-sm leading-6 text-text-muted">{skills[category].join(', ')}</p>
            {example && (
              <Link to={`/projects/${example.id}`} className="mt-auto text-sm font-semibold text-accent-deep">
                {example.label} <span aria-hidden>↗</span>
              </Link>
            )}
          </div>
        )
      })}
    </div>
  )
}

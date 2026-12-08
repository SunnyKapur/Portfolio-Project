import { useScrollReveal } from '@/shared/lib/hooks/useScrollReveal'
import type { Skill, SkillCategory } from '@/entities/skill/lib/skill.types'

interface SkillsGridProps {
  skills: Skill[]
}

const categoryOrder: SkillCategory[] = ['Frontend', 'Backend', 'Database', 'DevOps']

export function SkillsGrid({ skills }: SkillsGridProps) {
  const rootRef = useScrollReveal<HTMLDivElement>()

  return (
    <div ref={rootRef} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {categoryOrder.map((category) => (
        <div key={category} data-reveal className="rounded-2xl border border-border bg-bg-elevated p-5">
          <h3 className="text-lg font-semibold tracking-tight text-text">{category}</h3>
          <ul className="mt-4 flex flex-col gap-2.5 border-t border-border pt-4">
            {skills
              .filter((skill) => skill.category === category)
              .map((skill) => (
                <li key={skill.name} className="flex items-center gap-2.5 text-sm text-text-muted">
                  <svg aria-hidden viewBox="0 0 20 20" fill="none" className="h-4 w-4 shrink-0 text-accent">
                    <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.15" />
                    <path d="M6 10.2l2.4 2.4L14 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {skill.name}
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

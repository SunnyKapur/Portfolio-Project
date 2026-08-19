import { useScrollReveal } from '@/shared/lib/hooks/useScrollReveal'
import type { Skill, SkillCategory } from '@/entities/skill/lib/skill.types'

interface SkillsGridProps {
  skills: Skill[]
}

const categoryOrder: SkillCategory[] = ['Frontend', 'Backend', 'Database', 'DevOps']

export function SkillsGrid({ skills }: SkillsGridProps) {
  const rootRef = useScrollReveal<HTMLDivElement>()

  return (
    <div ref={rootRef} className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
      {categoryOrder.map((category) => (
        <div key={category} data-reveal>
          <p className="text-sm uppercase tracking-[0.3em] text-text-muted">{category}</p>
          <ul className="mt-4 flex flex-col gap-2">
            {skills
              .filter((skill) => skill.category === category)
              .map((skill) => (
                <li key={skill.name} className="text-lg">
                  {skill.name}
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

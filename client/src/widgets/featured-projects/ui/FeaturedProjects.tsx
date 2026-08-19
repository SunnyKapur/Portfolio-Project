import { Link } from 'react-router-dom'
import { Section } from '@/shared/ui/Section'
import { ProjectCard } from '@/entities/project/ui/ProjectCard'
import { useScrollReveal } from '@/shared/lib/hooks/useScrollReveal'
import type { Project } from '@/entities/project/lib/project.types'

interface FeaturedProjectsProps {
  projects: Project[]
}

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  const rootRef = useScrollReveal<HTMLDivElement>()

  return (
    <Section>
      <div ref={rootRef}>
        <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-text-muted">Selected work</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Featured projects</h2>
          </div>
          <Link to="/projects" className="text-sm font-medium text-accent underline-offset-4 hover:underline">
            View all projects →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div key={project.id} data-reveal>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

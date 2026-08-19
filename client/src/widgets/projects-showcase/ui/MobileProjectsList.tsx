import { Container } from '@/shared/ui/Container'
import { ProjectCard } from '@/entities/project/ui/ProjectCard'
import type { Project } from '@/entities/project/lib/project.types'

interface MobileProjectsListProps {
  projects: Project[]
}

export function MobileProjectsList({ projects }: MobileProjectsListProps) {
  return (
    <Container className="py-16 md:hidden">
      <div className="flex flex-col gap-10">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Container>
  )
}

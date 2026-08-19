import { useLoaderData } from 'react-router-dom'
import { ProjectsShowcase } from '@/widgets/projects-showcase/ui/ProjectsShowcase'
import { MobileProjectsList } from '@/widgets/projects-showcase/ui/MobileProjectsList'
import { useMediaQuery } from '@/shared/lib/hooks/useMediaQuery'
import { getProjects } from '@/entities/project/api/projects.api'
import type { Project } from '@/entities/project/lib/project.types'

export async function projectsLoader() {
  const projects = await getProjects()
  return { projects }
}

export function ProjectsPage() {
  const { projects } = useLoaderData() as { projects: Project[] }
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  if (isDesktop && !prefersReducedMotion) {
    return <ProjectsShowcase projects={projects} />
  }

  return <MobileProjectsList projects={projects} />
}

export default ProjectsPage

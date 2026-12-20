import { useLoaderData } from 'react-router-dom'
import { ProjectsShowcase } from '@/widgets/projects-showcase/ui/ProjectsShowcase'
import { MobileProjectsList } from '@/widgets/projects-showcase/ui/MobileProjectsList'
import { useMediaQuery } from '@/shared/lib/hooks/useMediaQuery'
import type { Project } from '@/entities/project/lib/project.types'

export function ProjectsPage() {
  const projects = useLoaderData<Project[]>()
  const canShowPinnedPanels = useMediaQuery('(min-width: 1024px) and (min-height: 720px)')
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  if (canShowPinnedPanels && !prefersReducedMotion) {
    return <ProjectsShowcase projects={projects} />
  }

  return <MobileProjectsList projects={projects} />
}

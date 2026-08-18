import { useLoaderData } from 'react-router-dom'
import { Section } from '@/shared/ui/Section'
import { ProjectCard } from '@/entities/project/ui/ProjectCard'
import { getProjects } from '@/entities/project/api/projects.api'
import type { Project } from '@/entities/project/lib/project.types'

export async function projectsLoader() {
  const projects = await getProjects()
  return { projects }
}

export function ProjectsPage() {
  const { projects } = useLoaderData() as { projects: Project[] }

  return (
    <Section>
      <h1 className="text-4xl font-semibold">Projects</h1>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  )
}

export default ProjectsPage

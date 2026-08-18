import { useLoaderData, type LoaderFunctionArgs } from 'react-router-dom'
import { Section } from '@/shared/ui/Section'
import { getProjectById } from '@/entities/project/api/projects.api'
import type { Project } from '@/entities/project/lib/project.types'

export async function projectDetailsLoader({ params }: LoaderFunctionArgs) {
  const project = await getProjectById(params.id ?? '')
  if (!project) {
    throw new Response('Project not found', { status: 404 })
  }
  return { project }
}

export function ProjectDetailsPage() {
  const { project } = useLoaderData() as { project: Project }

  return (
    <Section>
      <h1 className="text-4xl font-semibold">{project.title}</h1>
      <p className="mt-4 max-w-2xl text-[var(--color-text-muted)]">{project.description}</p>
    </Section>
  )
}

export default ProjectDetailsPage

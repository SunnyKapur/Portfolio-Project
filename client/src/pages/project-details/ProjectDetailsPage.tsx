import { Link, useLoaderData, type LoaderFunctionArgs } from 'react-router-dom'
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
      <Link to="/projects" className="text-sm font-medium text-text-muted hover:text-text">
        ← All projects
      </Link>

      <h1 className="mt-6 text-4xl font-semibold sm:text-5xl">{project.title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-text-muted">{project.description}</p>

      <ul className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li key={tag} className="rounded-full border border-border px-3 py-1 text-xs text-text-muted">
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex gap-6 text-sm">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-accent hover:underline">
            View live site →
          </a>
        )}
        {project.repoUrl && (
          <a href={project.repoUrl} target="_blank" rel="noreferrer" className="text-text-muted hover:underline">
            Source code
          </a>
        )}
      </div>
    </Section>
  )
}

export default ProjectDetailsPage

import type { Project } from '../lib/project.types'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent">
      <h3 className="text-xl font-semibold">{project.title}</h3>
      <p className="mt-2 text-sm text-text-muted">{project.description}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li key={tag} className="rounded-full border border-border px-3 py-1 text-xs text-text-muted">
            {tag}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex gap-4 text-sm">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-accent hover:underline">
            Live site
          </a>
        )}
        {project.repoUrl && (
          <a href={project.repoUrl} target="_blank" rel="noreferrer" className="text-text-muted hover:underline">
            Source
          </a>
        )}
      </div>
    </article>
  )
}

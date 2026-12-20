import { Link } from 'react-router-dom'
import type { Project } from '@/entities/project/lib/project.types'

interface ProjectPanelProps {
  project: Project
  index: number
  total: number
}

export function ProjectPanel({ project, index, total }: ProjectPanelProps) {
  return (
    <article className="flex h-screen w-screen shrink-0 items-center px-10 pt-16 md:px-24">
      <div className="max-w-2xl">
        <span className="font-mono text-sm text-text-muted">
          <span className="text-highlight">{String(index + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
        </span>

        <h2 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.045em] text-text sm:text-6xl">
          <Link to={`/projects/${project.id}`} className="hover:text-accent">
            {project.title}
          </Link>
        </h2>

        <p className="mt-6 line-clamp-4 max-w-lg text-lg text-text-muted">{project.description}</p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-border px-3 py-1 text-xs text-text-muted">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-6 text-sm">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-violet-200 hover:underline">
              View live site →
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="text-text-muted hover:underline">
              Source code
            </a>
          )}
          <Link to={`/projects/${project.id}`} aria-label={`Full details for ${project.title}`} className="inline-flex min-h-11 items-center rounded-full border border-white/25 bg-black/20 px-5 font-medium text-text transition-colors hover:border-violet-300">
            Full details →
          </Link>
        </div>
      </div>
    </article>
  )
}

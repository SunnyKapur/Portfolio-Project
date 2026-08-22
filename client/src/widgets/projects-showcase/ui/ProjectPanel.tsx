import { Link } from 'react-router-dom'
import type { Project } from '@/entities/project/lib/project.types'

interface ProjectPanelProps {
  project: Project
  index: number
  total: number
}

export function ProjectPanel({ project, index, total }: ProjectPanelProps) {
  return (
    <div className="flex h-screen w-screen shrink-0 items-center px-10 md:px-24">
      <div className="max-w-2xl">
        <span className="font-mono text-sm text-text-muted">
          <span className="text-highlight">{String(index + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
        </span>

        <h3 className="mt-4 text-4xl font-semibold text-text sm:text-6xl">
          <Link to={`/projects/${project.id}`} className="hover:text-accent">
            {project.title}
          </Link>
        </h3>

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
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-accent hover:underline">
              View live site →
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="text-text-muted hover:underline">
              Source code
            </a>
          )}
          <Link to={`/projects/${project.id}`} className="text-text-muted hover:underline">
            Full details →
          </Link>
        </div>
      </div>
    </div>
  )
}

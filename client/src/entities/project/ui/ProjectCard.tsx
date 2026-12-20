import { Link } from 'react-router-dom'
import { useRef } from 'react'
import { useNearViewport } from '@/shared/lib/hooks/useNearViewport'
import { projectImageSrcSet } from '../lib/projectImage'
import type { Project } from '../lib/project.types'

interface ProjectCardProps {
  project: Project
  heading?: 'h2' | 'h3'
}

const MAX_VISIBLE_TAGS = 3

export function ProjectCard({ project, heading: Heading = 'h3' }: ProjectCardProps) {
  const imageRef = useRef<HTMLDivElement>(null)
  const loadImage = useNearViewport(imageRef)
  const visibleTags = project.tags.slice(0, MAX_VISIBLE_TAGS)
  const extraTagCount = project.tags.length - visibleTags.length

  return (
    <article className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-border bg-bg-elevated shadow-(--shadow-soft) transition-colors hover:border-accent focus-within:border-accent">
      {project.image && (
        <div ref={imageRef} className="relative aspect-[2/1] overflow-hidden bg-surface">
          {loadImage && <img
            src={project.image}
            srcSet={projectImageSrcSet(project.image, [420, 700, 900])}
            sizes="(min-width: 768px) 480px, (min-width: 640px) 50vw, 90vw"
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
          />}
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />
        </div>
      )}
      <div className="flex grow flex-col p-5 sm:p-6">
        <Heading className="text-xl font-semibold leading-tight tracking-tight text-text">{project.title}</Heading>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-text-muted">{project.description}</p>
        <div className="mt-auto pt-5">
          <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
            {visibleTags.map((tag) => (
              <li key={tag} className="rounded-full border border-border bg-surface px-2.5 py-1 text-xs text-text-muted">
                {tag}
              </li>
            ))}
            {extraTagCount > 0 && (
              <li className="rounded-full border border-border px-3 py-1 text-xs text-text-muted">+{extraTagCount}</li>
            )}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border pt-4 text-sm">
            <Link to={`/projects/${project.id}`} aria-label={`View details for ${project.title}`} className="inline-flex min-h-9 items-center gap-1.5 font-semibold text-text hover:text-accent">
              View details <span aria-hidden>↗</span>
            </Link>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center text-text-muted hover:underline">
                Live site
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center text-text-muted hover:underline">
                Source
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

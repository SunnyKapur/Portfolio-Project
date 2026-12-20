import { Link, useLoaderData } from 'react-router-dom'
import { Section } from '@/shared/ui/Section'
import type { Project } from '@/entities/project/lib/project.types'
import { projectImageSrcSet } from '@/entities/project/lib/projectImage'

export function ProjectDetailsPage() {
  const project = useLoaderData<Project>()

  return (
    <Section>
      <Link to="/projects" className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-bg-elevated px-4 text-sm font-medium text-text transition-colors hover:border-accent">
        ← All projects
      </Link>

      <article className="mt-6 overflow-hidden rounded-3xl border border-border bg-bg-elevated shadow-(--shadow-soft)">
        {project.image && (
          <div className="relative aspect-[2/1] max-h-80 overflow-hidden bg-surface sm:aspect-[3/1]">
            <img
              src={project.image}
              srcSet={projectImageSrcSet(project.image, [420, 700, 900, 1120, 1440, 1920])}
              sizes="(min-width: 1152px) 1072px, (min-width: 768px) calc(100vw - 80px), calc(100vw - 48px)"
              alt=""
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
          </div>
        )}
        <div className="p-6 sm:p-10 lg:p-14">
          <h1 className="max-w-[24ch] text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-3xl text-pretty text-base leading-relaxed text-text-muted sm:text-lg">{project.description}</p>

          <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-border bg-surface px-3 py-1 text-sm text-text-muted">
                {tag}
              </li>
            ))}
          </ul>

          {(project.liveUrl || project.repoUrl) && (
            <div className="mt-7 flex flex-wrap gap-3 border-t border-border pt-6 text-sm">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent-deep px-5 font-medium text-white transition-colors hover:bg-accent-deep-hover">
                  View live site <span aria-hidden>↗</span>
                </a>
              )}
              {project.repoUrl && (
                <a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-border px-5 font-medium text-text transition-colors hover:border-accent">
                  Source code
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </Section>
  )
}

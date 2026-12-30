import { Link, useLoaderData } from 'react-router-dom'
import { Section } from '@/shared/ui/Section'
import type { Project } from '@/entities/project/lib/project.types'
import { projectImageSrcSet } from '@/entities/project/lib/projectImage'
import { projects } from '@/entities/project/api/projects.data'
import { MaterialCover } from '@/shared/motion/MaterialCover'
import { coverEffect } from '@/shared/motion/coverEffects'

export function ProjectDetailsPage() {
  const project = useLoaderData<Project>()
  const next = projects[(projects.findIndex(item => item.id === project.id) + 1) % projects.length]

  return (
    <Section>
      <Link to="/projects" className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-bg-elevated px-4 text-sm font-medium text-text transition-colors hover:border-accent">
        ← All projects
      </Link>

      <article className="mt-6 overflow-hidden rounded-3xl border border-border bg-bg-elevated shadow-(--shadow-soft)">
        {project.image && (
          <div className="relative aspect-[2/1] max-h-80 w-full overflow-hidden bg-surface sm:aspect-[3/1]">
            <MaterialCover
              key={project.id}
              variant="banner"
              effect={coverEffect(project.id)}
              src={project.image}
              sizes="(min-width: 1152px) 1072px, (min-width: 768px) calc(100vw - 80px), calc(100vw - 48px)"
            />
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

          {project.technicalNote && (
            <section className="mt-7 max-w-3xl border-l-2 border-accent pl-4 sm:pl-6">
              <h2 className="text-xl font-semibold">{project.technicalNote.title}</h2>
              <p className="mt-2 leading-relaxed text-text-muted">{project.technicalNote.body}</p>
            </section>
          )}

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

      <Link className="next-project" data-theme="dark" to={'/projects/' + next.id}>
        {next.image && <img key={next.id} src={next.image} srcSet={projectImageSrcSet(next.image)}
          sizes="(min-width: 1152px) 1072px, 95vw" alt="" loading="lazy" decoding="async" />}
        <span>
          <span className="text-xs font-semibold tracking-[.2em] text-violet-200 uppercase">Next project</span>
          <span className="mt-2 block max-w-[24ch] text-balance font-display text-2xl leading-tight font-semibold tracking-tight sm:text-4xl">{next.title}</span>
        </span>
        <span className="next-arrow" aria-hidden>→</span>
      </Link>
    </Section>
  )
}

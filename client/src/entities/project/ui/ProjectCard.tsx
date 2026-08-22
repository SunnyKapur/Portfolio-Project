import { Link } from 'react-router-dom'
import type { Project } from '../lib/project.types'

interface ProjectCardProps {
  project: Project
}

const MAX_VISIBLE_TAGS = 3

// The card only ever renders this image at ~340-440px wide, but
// `project.image` is the same full-size (w=1920) URL also used as a
// full-bleed panel background elsewhere — downloading that here would be
// ~4-5x more bytes than the card can even display. Unsplash resizes
// on the fly via the `w` query param, so a srcset lets the browser pick
// a size close to its actual rendered width instead.
const CARD_IMAGE_WIDTHS = [420, 700, 900]

function buildCardSrcSet(image: string) {
  return CARD_IMAGE_WIDTHS.map((width) => {
    const url = new URL(image)
    url.searchParams.set('w', String(width))
    return `${url.toString()} ${width}w`
  }).join(', ')
}

// Description/tags/links stay fully shown on touch devices (there's no
// hover to reveal them with) and only collapse to just the title — sliding
// the rest up into view on hover — for devices with a real pointer.
const REVEAL_CLASSES =
  'translate-y-0 opacity-100 transition-[transform,opacity] duration-500 ease-out [@media(hover:hover)]:translate-y-6 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100'

export function ProjectCard({ project }: ProjectCardProps) {
  const visibleTags = project.tags.slice(0, MAX_VISIBLE_TAGS)
  const extraTagCount = project.tags.length - visibleTags.length

  return (
    <article className="group relative flex h-105 w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent">
      {project.image && (
        <img
          src={project.image}
          srcSet={buildCardSrcSet(project.image)}
          sizes="(min-width: 1024px) 440px, (min-width: 640px) 380px, 340px"
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-bg/20" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-bg via-bg/60 to-transparent" />

      <div className="relative mt-auto flex flex-col p-5">
        <h3 className="line-clamp-1 text-lg font-semibold text-text">
          <Link to={`/projects/${project.id}`} className="hover:text-accent">
            {project.title}
          </Link>
        </h3>

        <div className={REVEAL_CLASSES}>
          <p className="mt-2 line-clamp-2 text-sm text-text-muted">{project.description}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {visibleTags.map((tag) => (
              <li key={tag} className="rounded-full border border-border px-3 py-1 text-xs text-text-muted">
                {tag}
              </li>
            ))}
            {extraTagCount > 0 && (
              <li className="rounded-full border border-border px-3 py-1 text-xs text-text-muted">+{extraTagCount}</li>
            )}
          </ul>
          <div className="mt-4 flex gap-4 text-sm">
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
        </div>
      </div>
    </article>
  )
}

import { memo, useRef } from 'react'
import { Link } from 'react-router-dom'
import type { Project } from '@/entities/project/lib/project.types'
import { projectImageSrcSet } from '@/entities/project/lib/projectImage'

export const ProjectIndex = memo(function ProjectIndex({ projects }: { projects: Project[] }) {
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}
        className="project-index-trigger">
        <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5">
          <path d="M1 3h14M1 8h14M1 13h14" />
        </svg>
        Index
      </button>
      <dialog ref={dialog} data-theme="dark" aria-labelledby="project-index-title"
        className="project-index m-auto w-[min(92vw,40rem)] scroll-pt-20 rounded-2xl border border-white/15 bg-bg-elevated px-5 text-text backdrop:bg-black/70 sm:px-8">
        <div className="sticky top-0 flex items-center justify-between bg-bg-elevated py-4">
          <h2 id="project-index-title" className="font-display text-2xl font-semibold">Project index</h2>
          <button type="button" onClick={() => dialog.current?.close()} className="min-h-11 cursor-pointer px-2 text-sm text-violet-200 hover:underline">Close</button>
        </div>
        <ul className="pb-4">
          {projects.map(project => (
            <li key={project.id} className="border-t border-white/15">
              <Link to={'/projects/' + project.id} onClick={() => dialog.current?.close()}
                className="flex items-center gap-3 py-4 hover:text-violet-200 sm:gap-5">
                {project.image && <img alt="" loading="lazy" src={project.image} srcSet={projectImageSrcSet(project.image)} sizes="80px"
                  className="h-12 w-16 shrink-0 rounded-md object-cover sm:w-20" />}
                <span className="font-display text-base font-medium leading-tight sm:text-xl">{project.title}</span>
                <span aria-hidden className="ml-auto">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  )
})

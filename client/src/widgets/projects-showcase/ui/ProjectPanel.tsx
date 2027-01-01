import { memo } from 'react'
import { Link } from 'react-router-dom'
import { MaterialCover } from '@/shared/motion/MaterialCover'
import { coverEffect } from '@/shared/motion/coverEffects'
import type { Project } from '@/entities/project/lib/project.types'
import { panelBackgrounds } from '../lib/panelColors'

interface ProjectPanelProps {
  project: Project
  index: number
  active: boolean
  previewReady: boolean
  loadCover: boolean
}

export const ProjectPanel = memo(function ProjectPanel({ project, index, active, previewReady, loadCover }: ProjectPanelProps) {
  return (
    <article className="project-slide" inert={!active} aria-label={project.title}>
      <div className="slide-picture" style={{ background: panelBackgrounds[index % panelBackgrounds.length] }}>
        {project.image && loadCover && (
          <MaterialCover src={project.image} effect={coverEffect(project.id)} variant="work" active={active} previewReady={previewReady}
            sizes="(max-width: 900px) 100vh, (max-aspect-ratio: 16/9) 170vh, 100vw" />
        )}
        <div aria-hidden className="showcase-beam" />
      </div>
      <div className="slide-copy">
        <h2><Link to={'/projects/' + project.id}>{project.title}</Link></h2>
        <p>{project.highlight}</p>
        <ul aria-label="Technologies">
          {project.tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
        <div className="slide-links">
          <Link to={'/projects/' + project.id} aria-label={'Full details for ' + project.title}>Full details ↗</Link>
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">View live site ↗</a>}
          {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer">Source code</a>}
        </div>
      </div>
    </article>
  )
})

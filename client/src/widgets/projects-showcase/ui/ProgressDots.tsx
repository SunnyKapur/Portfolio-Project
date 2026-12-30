import type { Project } from '@/entities/project/lib/project.types'

interface ProgressDotsProps {
  projects: Project[]
  activeIndex: number
  select: (index: number) => void
}

export function ProgressDots({ projects, activeIndex, select }: ProgressDotsProps) {
  return (
    <nav className="showcase-controls" aria-label="Choose project">
      <button className="slide-arrow" aria-label="Previous project" disabled={!activeIndex}
        onClick={() => select(activeIndex - 1)}>←</button>
      <div className="slide-steps">
        {projects.map((project, index) => (
          <button key={project.id} aria-label={'Show ' + project.title}
            aria-current={index === activeIndex ? 'step' : undefined}
            title={project.title} onClick={() => select(index)}>
            <span />
          </button>
        ))}
      </div>
      <button className="slide-arrow" aria-label="Next project" disabled={activeIndex === projects.length - 1}
        onClick={() => select(activeIndex + 1)}>→</button>
    </nav>
  )
}

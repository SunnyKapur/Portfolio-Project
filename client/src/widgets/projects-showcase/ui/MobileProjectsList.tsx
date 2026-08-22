import { Container } from '@/shared/ui/Container'
import { CrossfadeBackground } from '@/shared/ui/CrossfadeBackground'
import { ProjectCard } from '@/entities/project/ui/ProjectCard'
import { useScrollReveal } from '@/shared/lib/hooks/useScrollReveal'
import { useMediaQuery } from '@/shared/lib/hooks/useMediaQuery'
import { panelBackgrounds } from '../lib/panelColors'
import type { Project } from '@/entities/project/lib/project.types'

interface MobileProjectsListProps {
  projects: Project[]
}

// A dedicated ambient backdrop (same photo ProcessSection uses) rather than
// one of the project photos — otherwise it's just the first card's own
// image duplicated as its blurred backdrop directly behind it.
const AMBIENT_BACKGROUND_IMAGE = 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80'

export function MobileProjectsList({ projects }: MobileProjectsListProps) {
  const rootRef = useScrollReveal<HTMLDivElement>()
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const showBackground = !prefersReducedMotion

  return (
    <div data-theme={showBackground ? 'dark' : undefined} className="relative overflow-hidden py-16 md:hidden">
      {showBackground && (
        <div className="pointer-events-none absolute inset-0 -z-10">
          <CrossfadeBackground images={[AMBIENT_BACKGROUND_IMAGE]} fallbacks={panelBackgrounds} activeIndex={0} />
          <div className="absolute inset-0 bg-bg/45" />
        </div>
      )}

      <Container>
        <div ref={rootRef} className="flex flex-col gap-10">
          {projects.map((project) => (
            <div key={project.id} data-reveal>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  )
}

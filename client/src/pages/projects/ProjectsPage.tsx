import { projects } from '@/entities/project/api/projects.data'
import { ProjectsShowcase } from '@/widgets/projects-showcase/ui/ProjectsShowcase'
import { MobileProjectsList } from '@/widgets/projects-showcase/ui/MobileProjectsList'
import { useMediaQuery } from '@/shared/lib/hooks/useMediaQuery'
import { useHydrated } from '@/shared/lib/hooks/useHydrated'

export function ProjectsPage() {
  const hydrated = useHydrated()
  const canShowPinnedPanels = useMediaQuery('(min-width: 320px) and (min-height: 600px)')
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  // Before matchMedia is available, CSS selects the same layout from the HTML.
  // Drop the unused branch as soon as the browser preferences are known.
  const pinned = canShowPinnedPanels && !prefersReducedMotion
  return (
    <>
      {(!hydrated || pinned) && <ProjectsShowcase projects={projects} />}
      {(!hydrated || !pinned) && <MobileProjectsList projects={projects} />}
    </>
  )
}

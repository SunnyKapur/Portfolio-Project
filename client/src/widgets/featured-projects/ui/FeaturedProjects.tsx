import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Container } from '@/shared/ui/Container'
import { CrossfadeBackground } from '@/shared/ui/CrossfadeBackground'
import { ProjectCard } from '@/entities/project/ui/ProjectCard'
import { useScrollReveal } from '@/shared/lib/hooks/useScrollReveal'
import { useMediaQuery } from '@/shared/lib/hooks/useMediaQuery'
import { panelBackgrounds } from '@/widgets/projects-showcase/lib/panelColors'
import type { Project } from '@/entities/project/lib/project.types'

gsap.registerPlugin(ScrollTrigger)

interface FeaturedProjectsProps {
  projects: Project[]
}

const CARD_WIDTH = 440

interface DesktopScrollRowProps extends FeaturedProjectsProps {
  onActiveIndexChange: (index: number) => void
}

function DesktopScrollRow({ projects, onActiveIndexChange }: DesktopScrollRowProps) {
  const pinRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const pin = pinRef.current
    const track = trackRef.current
    if (!pin || !track) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        x: () => -(track.scrollWidth - pin.clientWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top+=80',
          end: () => `+=${track.scrollWidth - pin.clientWidth}`,
          pin: true,
          scrub: 1,
          onUpdate: (self) => {
            const index = Math.min(projects.length - 1, Math.round(self.progress * (projects.length - 1)))
            onActiveIndexChange(index)
          },
        },
      })

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
      }
    }, pin)

    return () => ctx.revert()
  }, [projects.length, onActiveIndexChange])

  return (
    <div ref={pinRef} className="relative overflow-hidden">
      <div ref={trackRef} className="flex w-max gap-12 py-10 will-change-transform">
        {projects.map((project) => (
          <div key={project.id} style={{ width: CARD_WIDTH }} className="shrink-0">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </div>
  )
}

function MobileScrollRow({ projects }: FeaturedProjectsProps) {
  return (
    <div className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-2">
      {projects.map((project) => (
        <div key={project.id} style={{ width: 340 }} className="shrink-0 snap-start">
          <ProjectCard project={project} />
        </div>
      ))}
    </div>
  )
}

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  const rootRef = useScrollReveal<HTMLElement>()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const useScrollPin = isDesktop && !prefersReducedMotion
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    // Pinned dark only while the crossfading photo backdrop is actually
    // showing (desktop, motion allowed) — same reason as ProjectsShowcase.
    // The mobile/reduced-motion fallback has no backdrop, so it stays
    // theme-following as normal.
    <section
      ref={rootRef}
      data-theme={useScrollPin ? 'dark' : undefined}
      className={`relative overflow-hidden ${useScrollPin ? 'flex min-h-screen flex-col justify-center py-24' : 'py-24'}`}
    >
      {useScrollPin && (
        <div className="pointer-events-none absolute inset-0 -z-10">
          <CrossfadeBackground images={projects.map((p) => p.image)} fallbacks={panelBackgrounds} activeIndex={activeIndex} />
        </div>
      )}

      <Container>
        <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-text-muted">Selected work</p>
            <h2 className="mt-3 text-3xl font-semibold text-text sm:text-4xl">Featured projects</h2>
          </div>
          <Link to="/projects" className="text-sm font-medium text-accent underline-offset-4 hover:underline">
            View all projects →
          </Link>
        </div>
      </Container>

      <div className="relative mt-10">
        {useScrollPin ? (
          <Container>
            <DesktopScrollRow projects={projects} onActiveIndexChange={setActiveIndex} />
          </Container>
        ) : (
          <MobileScrollRow projects={projects} />
        )}
      </div>
    </section>
  )
}

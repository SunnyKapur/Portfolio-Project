import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ProjectPanel } from './ProjectPanel'
import { ProgressDots } from './ProgressDots'
import { CrossfadeBackground } from '@/shared/ui/CrossfadeBackground'
import { panelBackgrounds } from '../lib/panelColors'
import type { Project } from '@/entities/project/lib/project.types'

gsap.registerPlugin(ScrollTrigger)

interface ProjectsShowcaseProps {
  projects: Project[]
}

export function ProjectsShowcase({ projects }: ProjectsShowcaseProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          pin: true,
          scrub: 0.25,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const index = Math.min(projects.length - 1, Math.round(self.progress * (projects.length - 1)))
            setActiveIndex((prev) => (prev === index ? prev : index))
          },
        },
      })

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
      }
    }, section)

    return () => ctx.revert()
  }, [projects.length])

  return (
    // Pinned dark regardless of the site-wide theme toggle — every panel is
    // bare text directly on the CrossfadeBackground photo, no opaque card
    // behind it, so it needs to stay light-on-dark either way.
    <section ref={sectionRef} data-theme="dark" className="relative isolate h-screen overflow-hidden" aria-label="Projects">
      <CrossfadeBackground
        images={projects.map((project) => project.image)}
        fallbacks={panelBackgrounds}
        activeIndex={activeIndex}
      />

      <h1 className="pointer-events-none absolute top-20 left-10 z-10 text-xs font-semibold uppercase tracking-[0.24em] text-violet-300 md:left-24">
        Projects
      </h1>
      <div ref={trackRef} className="relative flex h-full will-change-transform">
        {projects.map((project, index) => (
          <ProjectPanel key={project.id} project={project} index={index} total={projects.length} />
        ))}
      </div>

      <ProgressDots total={projects.length} activeIndex={activeIndex} />
    </section>
  )
}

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

    let trigger: ScrollTrigger | undefined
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

      trigger = tween.scrollTrigger
      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
      }
    }, section)

    // Tab can reach links outside the visible panel. Align the native scroll
    // position with the focused article so the next scroll stays in sync.
    function revealFocus(event: FocusEvent) {
      if (!trigger || !track || !section || !(event.target instanceof HTMLElement)) return
      const article = event.target.closest('article')
      if (!article || !event.target.matches(':focus-visible')) return
      const index = Array.from(track.children).indexOf(article)
      if (index < 0) return
      section.scrollLeft = 0
      const progress = index / Math.max(1, projects.length - 1)
      window.scrollTo(0, trigger.start + progress * (trigger.end - trigger.start))
    }
    track.addEventListener('focusin', revealFocus)
    return () => {
      track.removeEventListener('focusin', revealFocus)
      ctx.revert()
    }
  }, [projects.length])

  return (
    // Pinned dark regardless of the site-wide theme toggle — every panel is
    // bare text directly on the CrossfadeBackground photo, no opaque card
    // behind it, so it needs to stay light-on-dark either way.
    <section ref={sectionRef} data-theme="dark" className="relative isolate h-screen overflow-hidden" aria-label="Projects">
      <CrossfadeBackground
        images={projects.map((project) => project.image)}
        showOverlay={false}
        fallbacks={panelBackgrounds}
        activeIndex={activeIndex}
      />
      {/* Keep contrast behind the copy as the photos crossfade beneath it. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-r from-bg/90 via-bg/75 via-60% to-transparent xl:via-bg/65 xl:via-45%" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-t from-bg/85 via-bg/10 to-bg/10" />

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

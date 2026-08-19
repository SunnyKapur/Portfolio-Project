import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ProjectPanel } from './ProjectPanel'
import { ProgressDots } from './ProgressDots'
import { getPanelBackground } from '../lib/panelColors'
import type { Project } from '@/entities/project/lib/project.types'

gsap.registerPlugin(ScrollTrigger)

interface ProjectsShowcaseProps {
  projects: Project[]
}

export function ProjectsShowcase({ projects }: ProjectsShowcaseProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const bgRefs = useRef<(HTMLDivElement | null)[]>([])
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
          scrub: 1,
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

  useLayoutEffect(() => {
    bgRefs.current.forEach((el, index) => {
      if (!el) return
      gsap.to(el, { opacity: index === activeIndex ? 1 : 0, duration: 0.6, ease: 'power2.out' })
    })
  }, [activeIndex])

  return (
    <div ref={sectionRef} className="relative h-screen overflow-hidden">
      <div className="absolute inset-0">
        {projects.map((project, index) => (
          <div
            key={project.id}
            ref={(el) => {
              bgRefs.current[index] = el
            }}
            className="absolute inset-0"
            style={{ background: getPanelBackground(index), opacity: index === 0 ? 1 : 0 }}
          />
        ))}
      </div>

      <div ref={trackRef} className="relative flex h-full will-change-transform">
        {projects.map((project, index) => (
          <ProjectPanel key={project.id} project={project} index={index} total={projects.length} />
        ))}
      </div>

      <ProgressDots total={projects.length} activeIndex={activeIndex} />
    </div>
  )
}

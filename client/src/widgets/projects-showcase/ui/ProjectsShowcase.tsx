import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ProjectIndex } from './ProjectIndex'
import { ProjectPanel } from './ProjectPanel'
import { ProgressDots } from './ProgressDots'
import { projectTransition } from '../lib/projectTransition'
import { followLight } from '@/shared/motion/followLight'
import type { Project } from '@/entities/project/lib/project.types'
import './showcase.css'

gsap.registerPlugin(ScrollTrigger)

interface ProjectsShowcaseProps {
  projects: Project[]
}

export function ProjectsShowcase({ projects }: ProjectsShowcaseProps) {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const [{ active, previous, settled }, setSlide] = useState({ active: 0, previous: 0, settled: false })
  const last = projects.length - 1
  // Even a quick reversal to the last project must wait for its new entrance.
  const setActive = useCallback((index: number) => {
    setSlide(slide => slide.active === index ? slide : {
      previous: slide.active, active: index, settled: false,
    })
  }, [])

  // Vertical scrolling and horizontal gestures share one native scroll position.
  function select(index: number) {
    const root = section.current
    const panel = stage.current
    if (!root || !panel || index < 0 || index > last) return
    const distance = root.offsetHeight - panel.offsetHeight
    window.scrollBy({ top: root.getBoundingClientRect().top + distance * index / last, behavior: 'instant' })
    setActive(index)
  }

  useLayoutEffect(() => {
    const root = section.current!
    const panel = stage.current!
    const trigger = ScrollTrigger.create({
      trigger: root,
      start: 'top top',
      end: () => '+=' + (root.offsetHeight - panel.offsetHeight),
      onUpdate: self => {
        const position = self.progress * last
        const index = Math.round(position)
        setActive(index)
        const image = panel.querySelectorAll('article')[index]?.querySelector('.cover-art')
        if (image) gsap.set(image, { xPercent: (index - position) * 7, scale: 1.08 })
      },
    })
    return () => trigger.kill()
  }, [last, setActive])

  useLayoutEffect(() => {
    const root = stage.current!
    const panels = root.querySelectorAll('article')
    const outgoing = panels[previous]
    const incoming = panels[active]
    const direction = active >= previous ? 1 : -1
    const context = gsap.context(() => {
      projectTransition({
        stage: root,
        incoming,
        outgoing,
        direction,
        id: projects[active].id,
        complete: () => setSlide(slide => slide.active === active ? { ...slide, settled: true } : slide),
      })
    }, root)
    return () => context.revert()
  }, [active, previous, projects])

  return (
    <section ref={section} data-theme="dark" aria-label="Projects" className="project-scroll"
      style={{ height: (100 + last * 76) + 'svh' }}>
      <div ref={stage} className="project-stage showcase-light" onPointerMove={followLight}
        onKeyDown={event => {
          if ((event.target as Element).closest('dialog') || event.altKey || event.metaKey || event.ctrlKey) return
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault()
            select(active + (event.key === 'ArrowRight' ? 1 : -1))
          }
        }}
        onTouchStart={event => {
          if ((event.target as Element).closest('dialog')) return
          const finger = event.touches[0]
          touch.current = event.touches.length === 1 ? { x: finger.clientX, y: finger.clientY } : null
        }}
        onTouchCancel={() => { touch.current = null }}
        onTouchEnd={event => {
          const start = touch.current
          touch.current = null
          if (!start) return
          const finger = event.changedTouches[0]
          const dx = start.x - finger.clientX
          if (Math.abs(dx) > Math.max(46, Math.abs(start.y - finger.clientY) * 1.4)) {
            if (event.cancelable) event.preventDefault()
            select(active + Math.sign(dx))
          }
        }}>
        <ProjectIndex projects={projects} />
        <h1>Projects <span>{String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span></h1>
        <div className="sr-only" aria-live="polite">{projects[active].title}</div>
        {projects.map((project, index) => (
          <ProjectPanel key={project.id} project={project} index={index} active={index === active}
            previewReady={index === active && settled}
            loadCover={Math.abs(index - active) <= 1 || (!settled && index === previous)} />
        ))}
        <div className="slide-fx" aria-hidden />
        <svg aria-hidden className="slide-glint" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="glass-edge">
              <stop stopColor="#c4aaff" stopOpacity="0" />
              <stop offset=".48" stopColor="#bc9eff" stopOpacity=".32" />
              <stop offset=".5" stopColor="white" stopOpacity=".92" />
              <stop offset=".52" stopColor="#c4aaff" stopOpacity=".18" />
              <stop offset="1" stopColor="#c4aaff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="51.5" width="12" height="100" transform="matrix(1 0 -.15 1 0 0)" fill="url(#glass-edge)" />
        </svg>
        <ProgressDots projects={projects} activeIndex={active} select={select} />
      </div>
    </section>
  )
}

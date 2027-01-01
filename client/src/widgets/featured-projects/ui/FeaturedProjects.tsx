import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { useScrollTrigger } from '@/shared/lib/hooks/useScrollTrigger'
import { Container } from '@/shared/ui/Container'
import { CrossfadeBackground } from '@/shared/ui/CrossfadeBackground'
import { ProjectCard } from '@/entities/project/ui/ProjectCard'
import { useScrollReveal } from '@/shared/lib/hooks/useScrollReveal'
import { useMediaQuery } from '@/shared/lib/hooks/useMediaQuery'
import { panelBackgrounds } from '@/widgets/projects-showcase/lib/panelColors'
import type { Project } from '@/entities/project/lib/project.types'

interface FeaturedProjectsProps {
  projects: Project[]
}

const CARD_WIDTH = 440

// A dedicated ambient backdrop for the mobile fallback (same photo
// ProcessSection uses) — deliberately not one of the project photos, since
// that would just be the card's own image duplicated as its blurred
// backdrop directly behind it.
const AMBIENT_BACKGROUND_IMAGE = 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1120&q=60'

interface DesktopScrollRowProps extends FeaturedProjectsProps {
  onActiveIndexChange: (index: number) => void
}

function DesktopScrollRow({ projects, onActiveIndexChange }: DesktopScrollRowProps) {
  const status = useScrollTrigger()
  const ready = status === 'ready'
  const pinRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const pin = pinRef.current
    const track = trackRef.current
    if (!ready || !pin || !track) return

    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: () => -(track.scrollWidth - pin.clientWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top+=80',
          end: () => `+=${track.scrollWidth - pin.clientWidth}`,
          pin: true,
          scrub: 0.25,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const index = Math.min(projects.length - 1, Math.round(self.progress * (projects.length - 1)))
            onActiveIndexChange(index)
          },
        },
      })

    }, pin)

    return () => ctx.revert()
  }, [ready, projects.length, onActiveIndexChange])

  if (status === 'failed') return <MobileScrollRow projects={projects} />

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
  const row = useRef<HTMLDivElement>(null)
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  useLayoutEffect(() => {
    const el = row.current
    if (!el) return
    const update = () => {
      setAtStart(el.scrollLeft <= 1)
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1)
    }
    const resize = new ResizeObserver(update)
    resize.observe(el)
    el.addEventListener('scroll', update, { passive: true })
    return () => {
      resize.disconnect()
      el.removeEventListener('scroll', update)
    }
  }, [])

  function move(direction: number) {
    const el = row.current
    if (!el || el.children.length < 2) return
    const step = el.children[1].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left
    el.scrollBy({ left: direction * step, behavior: reduced ? 'instant' : 'smooth' })
  }

  return (
    <>
      <div ref={row} tabIndex={0} role="region" aria-label="Featured projects"
        className="flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pt-2 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onKeyDown={event => {
          if (event.target !== event.currentTarget || !['ArrowLeft','ArrowRight'].includes(event.key)) return
          event.preventDefault()
          move(event.key === 'ArrowRight' ? 1 : -1)
        }}>
        {projects.map((project) => (
          <div key={project.id} data-reveal className="w-[min(82vw,340px)] shrink-0 snap-start">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
      {!(atStart && atEnd) && (
        <div className="flex justify-end gap-2 px-6">
          {[-1, 1].map(dir => (
            <button key={dir} type="button" disabled={dir < 0 ? atStart : atEnd}
              aria-label={dir < 0 ? 'Previous featured project' : 'Next featured project'}
              className="size-11 cursor-pointer rounded-full border border-border bg-bg-elevated text-xl text-text hover:border-accent disabled:cursor-default disabled:opacity-40"
              onClick={() => move(dir)}>
              {dir < 0 ? '←' : '→'}
            </button>
          ))}
        </div>
      )}
    </>
  )
}

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  const rootRef = useScrollReveal<HTMLElement>()
  const isDesktop = useMediaQuery('(min-width: 768px) and (min-height: 680px)')
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const useScrollPin = isDesktop && !prefersReducedMotion
  // The horizontal scroll-jack pin is desktop-only (bad UX on touch), but
  // the dark cinematic backdrop + Ken Burns photo it sits on is worth
  // having on mobile too — only reduced-motion users skip it entirely.
  const showBackground = !prefersReducedMotion
  const [activeIndex, setActiveIndex] = useState(0)
  const active = useRef(0)
  const changePanel = useCallback((index: number) => {
    if (index === active.current) return
    active.current = index
    setActiveIndex(index)
  }, [])

  return (
    <section
      ref={rootRef}
      data-theme={showBackground ? 'dark' : undefined}
      className={`relative overflow-clip ${useScrollPin ? 'flex min-h-screen flex-col justify-center py-24' : 'py-24'}`}
    >
      {showBackground && (
        <div className="pointer-events-none absolute inset-0 -z-10">
          {/* Limit blended image layers to one viewport, even across a long pin. */}
          <div className={useScrollPin ? 'sticky top-0 h-screen' : 'absolute inset-0'}>
            <CrossfadeBackground
              images={useScrollPin ? projects.map((p) => p.image) : [AMBIENT_BACKGROUND_IMAGE]}
              fallbacks={panelBackgrounds}
              activeIndex={useScrollPin ? activeIndex : 0}
            />
            <div className="absolute inset-0 bg-bg/65" />
          </div>
        </div>
      )}

      <Container>
        <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-text-muted">Web applications</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.045em] text-text sm:text-5xl">Featured projects</h2>
          </div>
          <Link to="/projects" className="inline-flex min-h-11 items-center rounded-full border border-border bg-bg-elevated px-4 text-sm font-medium text-text transition-colors hover:border-accent">
            View all projects →
          </Link>
        </div>
      </Container>

      <div className="relative mt-6">
        {useScrollPin ? (
          <Container>
            <DesktopScrollRow projects={projects} onActiveIndexChange={changePanel} />
          </Container>
        ) : (
          <MobileScrollRow projects={projects} />
        )}
      </div>
    </section>
  )
}

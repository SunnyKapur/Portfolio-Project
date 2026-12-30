import { Section } from '@/shared/ui/Section'
import { Avatar } from '@/shared/ui/Avatar'
import { HeroStats } from '@/widgets/hero/ui/HeroStats'
import { ExperienceTimeline } from '@/widgets/experience-timeline/ui/ExperienceTimeline'
import { SkillsGrid } from '@/widgets/skills-grid/ui/SkillsGrid'
import { MagneticButton } from '@/shared/ui/MagneticButton'
import { siteConfig } from '@/shared/config/site'
import { experience } from '@/entities/experience/api/experience.data'
import { useEffect, useRef } from 'react'
import { followLight } from '@/shared/motion/followLight'
import { ParticleWord } from '@/widgets/hero/ui/ParticleWord'
import { Starfield } from '@/shared/ui/Starfield'
import { usePauseOffscreen } from '@/shared/lib/hooks/usePauseOffscreen'
import { useMediaQuery } from '@/shared/lib/hooks/useMediaQuery'
import { PortraitWaves } from './PortraitWaves'
import './about.css'

export function AboutPage() {
  const skills = useRef<HTMLDivElement>(null)
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  useEffect(() => {
    const grid = skills.current
    if (!grid || reduced) return
    const light = () => {
      const box = grid.getBoundingClientRect()
      if (box.bottom < 0 || box.top > window.innerHeight) return
      const y = Math.max(0, Math.min(box.height, window.innerHeight * .52 - box.top))
      grid.style.setProperty('--light-y', y + 'px')
      grid.style.setProperty('--light-x', box.width * (.5 + .28 * Math.sin(y / 150)) + 'px')
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        light()
        window.addEventListener('scroll', light, { passive: true })
      } else {
        window.removeEventListener('scroll', light)
      }
    })
    observer.observe(grid)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', light)
    }
  }, [reduced])
  const portrait = useRef<HTMLDivElement>(null)
  const scene = usePauseOffscreen<HTMLElement>()
  const invitation = usePauseOffscreen<HTMLElement>()

  useEffect(() => {
    const frame = portrait.current
    const image = frame?.querySelector('img')
    if (!frame || !image || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const reveal = () => image.classList.add('ink-portrait')
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.25) return
      observer.disconnect()
      if (image.complete) reveal()
      else image.addEventListener('load', reveal, { once: true })
    }, { threshold: 0.25 })
    observer.observe(frame)
    return () => {
      observer.disconnect()
      image.removeEventListener('load', reveal)
    }
  }, [])
  return (
    <>
      <Section ref={scene} data-theme="dark" className="inner-scene bio-scene" onPointerMove={followLight}>
        <Starfield />
        <div className="bio-layout">
          <div className="bio-heading">
            <p className="scene-label">
              About me
            </p>
            <h1 className="scene-title">
              Sunny <ParticleWord>Kapur</ParticleWord>
            </h1>
            <p className="mt-2 text-text-muted">{siteConfig.role}</p>
          </div>
          <div className="bio-orbit"
            onPointerMove={event => {
              if (reduced || event.pointerType !== 'mouse') return
              const frame = event.currentTarget
              const box = frame.getBoundingClientRect()
              frame.style.setProperty('--tilt-x', String((event.clientX - box.left) / box.width - .5))
              frame.style.setProperty('--tilt-y', String((event.clientY - box.top) / box.height - .5))
            }}
            onPointerLeave={({ currentTarget }) => {
              currentTarget.style.removeProperty('--tilt-x')
              currentTarget.style.removeProperty('--tilt-y')
            }}>
            <PortraitWaves />
            <div ref={portrait} className="bio-print">
              <Avatar fetchPriority="high" className="size-full object-cover" />
            </div>
            <span className="motion-chip" aria-hidden>
              <svg width="22" height="22" viewBox="-12 -12 24 24" fill="none" stroke="#76e4ff">
                <circle r="1.6" fill="#76e4ff"/>
                {[0,60,120].map(angle => <ellipse key={angle} rx="11" ry="4.2" transform={`rotate(${angle})`} />)}
              </svg>React
            </span>
            <span className="motion-chip" aria-hidden>
              <svg width="18" height="21" viewBox="0 0 18 22">
                <path fill="#60deff" d="M1 11 12 0h6L4 14zm5 5 6-6h6l-9 9z"/>
                <path fill="#5099ff" d="m6 16 3-3 9 9h-6z"/>
              </svg>Flutter
            </span>
          </div>
          <div className="bio-body">
            <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-text-muted sm:text-lg">
              I build web applications with React, Node.js, Express and MongoDB. My projects include a newsroom
              publishing system, a college admissions portal and a live cricket scoreboard. I also build mobile
              apps with Flutter and Dart.
            </p>
            <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-text-muted">
              For GramSabha News, I split the JavaScript bundle and optimized image delivery. That brought
              Largest Contentful Paint (LCP) down from 13 seconds to 3.8 seconds.
            </p>

            <div className="mt-7 border-t border-border pt-5">
              <HeroStats />
            </div>

            <div className="mt-8">
              <MagneticButton href={siteConfig.resumeUrl} download={siteConfig.resumeFilename}>
                Download resume
              </MagneticButton>
            </div>
          </div>
        </div>
      </Section>

      <Section id="experience" className="bio-path">
        <div className="career-layout">
          <div className="career-intro">
            <p className="scene-label">Experience</p>
            <h2 className="scene-title">From sales<br />to <em>software.</em></h2>
            <svg className="career-sketch" viewBox="0 0 360 126" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M6 75 16 63H40L50 75 28 99ZM6 75H50M20 75 28 63 36 75 28 99Z" />
              <path className="career-line" pathLength="1" d="M62 82C134 111 207 40 155 29C105 19 128 125 216 91C250 78 254 42 284 36m-15-6 16 6-8 15" />
              <path d="m316 22-11 10 11 10m28-20 11 10-11 10m-19 6 10-32" />
            </svg>
          </div>
          <ExperienceTimeline entries={experience} />
        </div>
      </Section>

      <Section id="skills" className="bio-skills">
        <p className="scene-label">Skills</p>
        <h2 className="scene-title">What I <em>build with.</em></h2>
        <div ref={skills} onPointerMove={reduced ? undefined : followLight} className="skills-light mt-8">
          <SkillsGrid />
        </div>
      </Section>

      <Section ref={invitation} className="bio-invite" data-theme="dark" onPointerMove={followLight}>
        <Starfield />
        <div className="invite-horizon" aria-hidden />
        <div className="invite-copy">
          <p className="scene-label">Got a project in mind?</p>
          <h2>Let’s build something <em>worth shipping.</em></h2>
          <MagneticButton href="/contact">Start a conversation <span aria-hidden>↗</span></MagneticButton>
        </div>
      </Section>
    </>
  )
}

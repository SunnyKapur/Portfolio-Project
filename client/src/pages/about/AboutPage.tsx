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

export function AboutPage() {
  const skills = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const grid = skills.current
    if (!grid) return
    const light = () => {
      const box = grid.getBoundingClientRect()
      if (box.bottom < 0 || box.top > window.innerHeight) return
      const y = Math.max(0, Math.min(box.height, window.innerHeight * .52 - box.top))
      grid.style.setProperty('--light-y', y + 'px')
      grid.style.setProperty('--light-x', (50 + 28 * Math.sin(y / 150)) + '%')
    }
    light()
    window.addEventListener('scroll', light, { passive: true })
    return () => window.removeEventListener('scroll', light)
  }, [])
  const portrait = useRef<HTMLDivElement>(null)
  const scene = usePauseOffscreen<HTMLElement>()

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
          <div className="bio-orbit">
            <div className="portrait-orbit" aria-hidden><i /><i /></div>
            <div ref={portrait} className="bio-print">
              <Avatar fetchPriority="high" className="size-full object-cover" />
            </div>
            <span className="motion-chip" aria-hidden>〈/〉 React</span>
            <span className="motion-chip" aria-hidden>✦ Flutter</span>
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
              <MagneticButton href={siteConfig.resumeUrl} download>
                Download resume
              </MagneticButton>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bio-path border-y border-border bg-bg-elevated">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          <div><p className="scene-label">Experience</p>
            <h2 className="scene-title">From sales to <em>software.</em></h2>
          </div>
          <ExperienceTimeline entries={experience} />
        </div>
      </Section>

      <Section>
        <h2 className="text-4xl font-semibold tracking-[-0.045em]">Skills</h2>
        <div ref={skills} onPointerMove={followLight} className="skills-light mt-8">
          <SkillsGrid />
        </div>
      </Section>
    </>
  )
}

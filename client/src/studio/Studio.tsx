import { useEffect, useRef, useState } from 'react'
import { Starfield } from '@/shared/ui/Starfield'
import { Silk } from '@/shared/motion/Silk'
import { HeroVisual } from '@/widgets/hero/ui/HeroVisual'
import { HeroStats } from '@/widgets/hero/ui/HeroStats'
import { ParticleWord } from '@/widgets/hero/ui/ParticleWord'
import { ReloadIntro } from '@/widgets/preloader/ui/ReloadIntro'
import { coverEffect } from '@/shared/motion/coverEffects'
import { MaterialCover } from '@/shared/motion/MaterialCover'
import { siteConfig } from '@/shared/config/site'
import { Avatar } from '@/shared/ui/Avatar'
import { useMediaQuery } from '@/shared/lib/hooks/useMediaQuery'
import { usePauseOffscreen } from '@/shared/lib/hooks/usePauseOffscreen'
import { followLight } from '@/shared/motion/followLight'
import { projects } from '@/entities/project/api/projects.data'
import { skills, type SkillCategory } from '@/entities/skill/api/skills.data'
import { experience } from '@/entities/experience/api/experience.data'
import { Crowd } from './Crowd'

const links = ['Work', 'Skills', 'About', 'Experience', 'Contact']
const numbers = (n: number) => String(n).padStart(2, '0')
function Roll({ text }: { text: string }) {
  return <span className="roll" aria-label={text}>{Array.from(text, (letter, i) => (
    <span key={i} style={{ transitionDelay: i * 16 + 'ms' }}>{letter}</span>
  ))}</span>
}

const captions: Record<string, [string, string]> = {
  'gramsabha-news-cms': ['GramSabha', 'A newsroom CMS that cut Largest Contentful Paint from 13 seconds to 3.8 seconds.'],
  'harishanti-medical-college': ['HariShanti', 'A medical college admissions portal with validated applications and automated tests.'],
  'personal-twilio-dialer': ['Twilio Dialer', 'International calls from your browser with the Twilio Voice SDK.'],
  'live-cricket-score': ['Live Cricket', 'Live scores and ball-by-ball commentary delivered to over 200 concurrent fans.'],
  bidnaam: ['BidArena', 'Live auctions with synchronized countdowns, bidding and chat.'],
  'sher-tax': ['Sher Tax', 'A tax-focused web application built with React and Vite.'],
}

function Header({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  return (
    <header className="studio-header" onKeyDown={e => {
      if (e.key === 'Escape') { setOpen(false); trigger.current?.focus() }
    }}>
      <a href="#top" className="signature" onClick={() => setOpen(false)}>
        <img src="/favicon.svg" width="40" height="40" alt="" />
        <span>Sunny Kapur<small>Full-stack developer</small></span>
      </a>
      <nav id="sections" data-open={open} aria-label="Sections" onPointerMove={followLight}>
        {links.map(name => <a key={name} href={'#' + name.toLowerCase()} onClick={() => setOpen(false)}><Roll text={name} /></a>)}
      </nav>
      <div className="tools">
        <button className="mode" aria-label="Dark mode" aria-pressed={dark} onClick={toggle}>
          <svg width="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" fill="none" aria-hidden>
            {dark ? <><circle cx="12" cy="12" r="4" /><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" /></> : <path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z" />}
          </svg>
        </button>
        <a href="#contact" className="action">Let's talk <span>↗</span></a>
        <button className="sections-button" ref={trigger} aria-expanded={open} aria-controls="sections" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      </div>
    </header>
  )
}

function Hero({ quiet }: { quiet: boolean }) {
  const ref = usePauseOffscreen<HTMLElement>()
  const ribbon = 'REACT　 ✦　 NODE.JS　 ✦　 TYPESCRIPT　 ✦　 FLUTTER　 ✦　 MONGODB　 ✦　 '
  const wave = useRef<SVGSVGElement>(null)
  useEffect(() => {
    const svg = wave.current
    if (!svg || quiet) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) svg.unpauseAnimations()
      else svg.pauseAnimations()
    })
    observer.observe(svg)
    return () => observer.disconnect()
  }, [quiet])
  return (
    <section id="top" ref={ref} className="studio-hero" onPointerMove={followLight}>
      <picture className="planet" aria-hidden>
        <source media="(max-width: 767px) and (orientation: portrait)" srcSet="/images/earth-tall.webp" />
        <img src="/images/earth-wide.webp" alt="" decoding="async" className="animate-deep-dive" />
      </picture>
      <div className="sky" aria-hidden><Starfield /></div>
      <div aria-hidden className="sunset"><div className="sunset-disc" /></div>
      <p className="intro-copy">I build web and mobile apps<br /> from API to interface<span>.</span></p>
      <svg ref={wave} className="ribbon" viewBox="0 0 1440 280" aria-hidden>
        <defs><path id="wave" d="M-45 176 C280 -16 425 302 742 163 S1170 -5 1480 157" /></defs>
        <use href="#wave" stroke="var(--ribbon)" strokeWidth="48" fill="none" />
        <text dy="6" fill="#191226" fontSize="17" fontWeight="700" letterSpacing="3">
          <textPath href="#wave" startOffset="0" textLength="3200" lengthAdjust="spacingAndGlyphs">{ribbon.repeat(4)}
            {!quiet && <animate attributeName="startOffset" from="-800" to="0" dur="18s" repeatCount="indefinite" />}
          </textPath>
        </text>
      </svg>
      <h1 className="big-name"><span><ParticleWord>Sunny</ParticleWord></span> <span><ParticleWord>Kapur</ParticleWord></span></h1>
      <div className="photo-stage">
        <HeroVisual />
      </div>
      <a className="round-mark" href="#work" aria-label="Scroll to selected work">
        <svg viewBox="0 0 120 120" aria-hidden>
          <defs><path id="round" d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1 -86 0" /></defs>
          <text fill="currentColor" fontSize="11" letterSpacing="2.1"><textPath href="#round" textLength="269">SELECTED WORK ✦ SCROLL DOWN ✦ </textPath></text>
        </svg>
        <span>↓</span>
      </a>
      <a href={siteConfig.resumeUrl} download={siteConfig.resumeFilename} className="resume">Download résumé <span>↓</span></a>
    </section>
  )
}

function Work() {
  const [current, setCurrent] = useState(0)
  const project = projects[current]
  const track = useRef<HTMLElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const pinned = useMediaQuery('(min-width: 1000px) and (min-height: 740px) and (prefers-reduced-motion: no-preference)')
  useEffect(() => {
    const el = track.current
    if (!el || !pinned) return
    let frame = 0
    function sync() {
      frame = 0
      if (!el) return
      const rect = el.getBoundingClientRect()
      const distance = rect.height - window.innerHeight
      if (distance <= 0 || rect.bottom < 0 || rect.top > window.innerHeight) return
      const fraction = Math.min(1, Math.max(0, -rect.top / distance))
      setCurrent(Math.round(fraction * (projects.length - 1)))
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(sync)
    }
    sync()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [pinned])
  function select(index: number) {
    const el = track.current
    if (el && pinned) {
      const rect = el.getBoundingClientRect()
      const offset = (rect.height - window.innerHeight) * index / (projects.length - 1)
      window.scrollBy({ top: rect.top + offset, behavior: 'instant' })
    }
    setCurrent(index)
  }
  function step(amount: number) {
    select((current + projects.length + amount) % projects.length)
  }
  return (
    <section id="work" ref={track} className="work" data-pinned={pinned}>
      <div className="studio-section work-stage">
      <div className="section-label"><span>01 / Selected work</span><span>{numbers(current + 1)} — {numbers(projects.length)}</span></div>
      <div className="work-frame" onTouchStart={e => {
        touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null
      }} onTouchCancel={() => { touch.current = null }}
        onTouchEnd={e => {
          if (touch.current === null) return
          const delta = touch.current.x - e.changedTouches[0].clientX
          if (Math.abs(delta) > Math.max(60, Math.abs(touch.current.y - e.changedTouches[0].clientY))) step(Math.sign(delta))
          touch.current = null
        }}>
        {project.image && <MaterialCover key={project.id} src={project.image} variant="work"
          effect={coverEffect(project.id)} sizes="(max-width: 760px) 960px, 92vw" />}
        <div className="work-copy" key={current} aria-live="polite">
          <p className="mono">Project {numbers(current + 1)}</p>
          <h2>{captions[project.id]?.[0] ?? project.title}</h2>
          <p>{captions[project.id]?.[1] ?? project.summary}</p>
          <small>{project.tags.slice(0, 4).join('  /  ')}</small>
          <div className="work-cta">
            <a href={'/projects/' + project.id} className="action"><Roll text="View project" /> <span>↗</span></a>
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Live site ↗</a>}
          </div>
        </div>
        <div className="arrows">
          <button aria-label="Previous project" onClick={() => step(-1)}>←</button>
          <button aria-label="Next project" onClick={() => step(1)}>→</button>
        </div>
      </div>
      <nav className="work-index" aria-label="Projects">
        {projects.map((p, i) => <button key={p.id} aria-pressed={i === current} onClick={() => select(i)}>
          <small>{numbers(i + 1)}</small> {captions[p.id]?.[0] ?? p.title}
        </button>)}
      </nav>
      </div>
    </section>
  )
}

const categories = Object.keys(skills) as SkillCategory[]
const all = Array.from(new Set(Object.values(skills).flat()))
function Skills() {
  const [category, change] = useState<SkillCategory | 'All'>('All')
  const items = category === 'All' ? all : skills[category]
  const drag = useRef<{ x: number; y: number; node: HTMLLIElement } | null>(null)
  const quiet = useMediaQuery('(prefers-reduced-motion: reduce)')
  return (
    <section className="studio-section skill-wall" id="skills" onPointerMove={followLight}>
      <div className="section-label"><span>02 / Skills</span><span aria-live="polite">{items.length} of {all.length}</span></div>
      <h2 className="display">My toolkit<span>.</span></h2>
      <nav aria-label="Filter skills">
        <button aria-pressed={category === 'All'} onClick={() => change('All')}>All</button>
        {categories.map(c => <button key={c} aria-pressed={c === category} onClick={() => change(c)}>{c}</button>)}
      </nav>
      <ul key={category} className="skill-cloud" onPointerMove={e => {
        if (!drag.current) return
        const { x, y, node } = drag.current
        node.style.translate = (e.clientX - x) + 'px ' + (e.clientY - y) + 'px'
      }} onLostPointerCapture={() => {
        if (!drag.current) return
        drag.current.node.style.removeProperty('translate')
        drag.current = null
      }}>
        {items.map((name, i) => <li key={name} style={{ animationDelay: (i % 13) * 23 + 'ms' }}
          onPointerDown={e => {
            if (quiet || !e.isPrimary || e.button !== 0) return
            e.currentTarget.setPointerCapture(e.pointerId)
            drag.current = { x: e.clientX, y: e.clientY, node: e.currentTarget }
          }}>{name}</li>)}
      </ul>
    </section>
  )
}

const demos = [
  { id: 'gramsabha-news-cms', fact: '13s → 3.8s', caption: 'Faster news pages', effect: 'Paper burn' },
  { id: 'live-cricket-score', fact: '200+', caption: 'Concurrent cricket fans', effect: 'Pond ripple' },
  { id: 'harishanti-medical-college', fact: 'CI/CD', caption: 'Tested admissions forms', effect: 'Ink reveal' },
] as const
function Story() {
  return (
    <>
      <section id="about" className="studio-section story">
        <div className="section-label"><span>03 / About</span><span>Sunny Kapur</span></div>
        <div className="story-split">
          <h2 className="display">From sales<br />to <em>software.</em></h2>
          <div className="story-photo" onPointerMove={followLight}>
            <Avatar loading="lazy" className="size-full object-cover" />
            <Avatar loading="lazy" alt="" className="ink-photo size-full object-cover" />
          </div>
          <div>
            <p>I used to manage billing, sales reports and inventory. Today I build the tools that help people get work done.</p>
            <p>At HighLeap Media, I work across React, Node.js and MongoDB. I also build mobile apps with Flutter.</p>
            <a href="/about">More about me ↗</a>
          </div>
        </div>
      </section>
      <section id="experience" className="studio-section journey">
        <div className="section-label"><span>04 / Experience</span><a href={siteConfig.resumeUrl} download={siteConfig.resumeFilename}>Résumé ↓</a></div>
        <h2 className="display">My path<span>.</span></h2>
        {experience.map((job, i) => (
          <details key={job.id} open={!i}>
            <summary><small>{job.period}</small><strong>{job.organization}</strong><span>{job.role}</span></summary>
            <p>{job.description}</p>
          </details>
        ))}
        <div className="stories" id="demos">
          <h3>Inside the projects</h3>
          <HeroStats />
          <div className="case-grid">
            {demos.map(({ id, fact, caption, effect }) => {
              const image = projects.find(p => p.id === id)?.image
              return <article key={id}>
                <a href={'/projects/' + id}>
                  {image && <MaterialCover variant="card" src={image} effect={effect} sizes="(min-width: 760px) 30vw, 90vw" />}
                  <span>{caption} ↗</span><strong>{fact}</strong>
                </a>
              </article>
            })}
          </div>
          <a href="/projects" className="action">Explore all projects <span>↗</span></a>
        </div>
      </section>
    </>
  )
}

function Contact({ dark }: { dark: boolean }) {
  return (
    <>
      <section id="contact" className="studio-section studio-contact" onPointerMove={followLight}>
        <Silk />
        <div className="section-label"><span>05 / Contact</span><span>Open a conversation</span></div>
        <h2 className="display">Let's build<br />together<span>.</span></h2>
        <a href={'mailto:' + siteConfig.email} className="email">{siteConfig.email} ↗</a>
        <div className="socials">
          <a href={siteConfig.socials.github} target="_blank" rel="noreferrer"><Roll text="GitHub ↗" /></a>
          <a href={siteConfig.socials.linkedin} target="_blank" rel="noreferrer"><Roll text="LinkedIn ↗" /></a>
          <a href="/contact"><Roll text="Contact form →" /></a>
        </div>
      </section>
      <footer className="studio-footer">
        <h2>Thanks for visiting<span>.</span></h2>
        <Crowd key={String(dark)} />
        <div className="foot-links">
          <span>© 2026 Sunny Kapur</span>
          <nav aria-label="Footer">{links.map(name => <a key={name} href={'#' + name.toLowerCase()}>{name}</a>)}</nav>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}

export function Studio() {
  const [dark, setDark] = useState(true)
  const quiet = useMediaQuery('(prefers-reduced-motion: reduce)')
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view')
          observer.unobserve(entry.target)
        }
      }
    }, { rootMargin: '0px 0px -8%' })
    document.querySelectorAll('.studio-section, .studio-footer').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  return (
    <div className="studio" data-theme={dark ? 'dark' : 'light'}>
      <ReloadIntro />
      <Header dark={dark} toggle={() => setDark(!dark)} />
      <main>
        <Hero quiet={quiet} />
        <Work />
        <Skills />
        <Story />
        <Contact dark={dark} />
      </main>
    </div>
  )
}

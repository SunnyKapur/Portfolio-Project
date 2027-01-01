import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Starfield } from '@/shared/ui/Starfield'
import { useMediaQuery } from '@/shared/lib/hooks/useMediaQuery'
import { projects } from '@/entities/project/api/projects.data'
import { projectImageSrcSet } from '@/entities/project/lib/projectImage'

const story = projects.find(item => item.id === 'gramsabha-news-cms')!
const clamp = (x: number) => Math.max(0, Math.min(1, x))

export function ProjectPortal() {
  const track = useRef<HTMLElement>(null)
  const metric = useRef<HTMLSpanElement>(null)
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const short = useMediaQuery('(max-height: 460px)')
  useEffect(() => {
    const section = track.current
    const number = metric.current
    if (!section || !number || reduced || short) return
    let frame = 0
    let previous = -1
    function paint() {
      frame = 0
      if (!section || !number) return
      const box = section.getBoundingClientRect()
      const progress = clamp(-box.top / Math.max(1, box.height - innerHeight))
      if (progress === previous) return
      previous = progress
      const open = clamp((progress - .12) / .58)
      const result = clamp((progress - .52) / .38)
      section.style.setProperty('--open', String(open))
      section.style.setProperty('--intro', String(1 - clamp(progress * 3.5)))
      section.style.setProperty('--result', String(clamp((progress - .39) * 5)))
      const label = (13 - 9.2 * result).toFixed(1)
      if (number.textContent !== label) number.textContent = label
    }
    function update() {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const observer = new IntersectionObserver(([entry]) => {
      section.classList.toggle('motion-paused', !entry.isIntersecting)
      if (entry.isIntersecting) {
        window.addEventListener('scroll', update, { passive: true })
        update()
      } else window.removeEventListener('scroll', update)
    }, { rootMargin: '120px 0px' })
    observer.observe(section)
    window.addEventListener('resize', update)
    paint()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      cancelAnimationFrame(frame)
      number.textContent = '3.8'
    }
  }, [reduced, short])
  return (
    <section id="portal" ref={track} className="motion-paused" data-theme="dark" aria-label="GramSabha performance story">
      <div className="portal-stage">
        <Starfield />
        <div className="gateway" aria-hidden>
          <div className="gateway-dial" />
          <div className="gateway-dial" />
          <div className="gateway-dial" />
        </div>
        <div className="portal-intro" aria-hidden>
          <p className="scene-label">Behind the build</p>
          <p className="scene-title">Every second<br /> <em>counts.</em></p>
          <span>Scroll to explore ↓</span>
        </div>
        <div className="portal-story" onFocus={e => {
          if (e.target.matches(':focus-visible') && track.current && !reduced && !short) {
            track.current.scrollIntoView({ block: 'end', behavior: 'instant' })
          }
        }}>
          {story.image && <img src={story.image} srcSet={projectImageSrcSet(story.image)} sizes="(orientation: portrait) 160vh, 100vw" alt="" loading="lazy" />}
          <div>
            <p className="scene-label">GramSabha News CMS</p>
            <p className="mt-3 text-sm text-violet-100">Largest Contentful Paint</p>
            <h2 aria-label="Largest Contentful Paint fell from 13 to 3.8 seconds">
              <span aria-hidden>13s → </span><span ref={metric} aria-hidden>3.8</span>s
            </h2>
            <p>I split the JavaScript bundle and optimized images so readers could see the news sooner.</p>
            <Link to={'/projects/' + story.id}>Explore GramSabha ↗</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

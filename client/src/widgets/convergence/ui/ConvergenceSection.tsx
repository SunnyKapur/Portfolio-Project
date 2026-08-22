import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Container } from '@/shared/ui/Container'
import { useScrollReveal } from '@/shared/lib/hooks/useScrollReveal'

gsap.registerPlugin(ScrollTrigger)

// Two real hand renders (self-hosted in public/images, already lit in the
// site's own violet on a pure-black backdrop) instead of one flattened
// photo — each is its own element so it can slide in independently on
// scroll. `mix-blend-lighten` drops their black background out against
// the section's own near-black bg (lighten keeps the max of each
// channel, so black contributes nothing and the backdrop shows through).
const HUMAN_HAND_IMAGE = '/images/hand-human.jpg'
const ROBOT_HAND_IMAGE = '/images/hand-robot.jpg'

const CONNECTED_SKILLS = [
  {
    label: 'Frontend',
    description: 'React, TypeScript, and motion that never gets in the way.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-6 w-6">
        <rect x="3" y="4.5" width="18" height="15" rx="2" />
        <path d="M3 8.5h18" />
        <circle cx="6" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'Backend',
    description: 'Node.js APIs and data modeling built to hold up under load.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-6 w-6">
        <rect x="3" y="4" width="18" height="6" rx="1.5" />
        <rect x="3" y="14" width="18" height="6" rx="1.5" />
        <circle cx="7" cy="7" r="0.6" fill="currentColor" stroke="none" />
        <circle cx="7" cy="17" r="0.6" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'DevOps',
    description: 'CI/CD, Docker, and cloud deploys that just work.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-6 w-6">
        <path d="M7 17.5a4 4 0 1 1 .7-7.94A5.5 5.5 0 0 1 18 11.5a3.5 3.5 0 0 1-.5 6H7z" />
      </svg>
    ),
  },
  {
    label: 'AI & Tools',
    description: 'LLMs and vector search, built with — not just talked about.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-6 w-6">
        <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
      </svg>
    ),
  },
]

export function ConvergenceSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const leftRef = useRef<HTMLImageElement>(null)
  const rightRef = useRef<HTMLImageElement>(null)
  const sparkRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLDivElement>(null)
  const skillsRef = useScrollReveal<HTMLDivElement>()

  useLayoutEffect(() => {
    const section = sectionRef.current
    const left = leftRef.current
    const right = rightRef.current
    const spark = sparkRef.current
    const fill = fillRef.current
    if (!section || !left || !right || !spark || !fill) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      gsap.set([left, right], { x: 0, opacity: 1 })
      gsap.set(spark, { opacity: 1, scale: 1 })
      gsap.set(fill, { scaleX: 1 })
      return
    }

    gsap.set([left, right], { opacity: 0.4 })
    gsap.set(spark, { opacity: 0, scale: 0.5 })
    gsap.set(fill, { scaleX: 0 })

    const ctx = gsap.context(() => {
      // One scroll-scrubbed timeline drives all of it: the two hands
      // sliding in from off-frame, the glow igniting where the fingers
      // nearly touch, and the skill-connector line filling in underneath
      // — so everything reads as one continuous "connecting" motion as
      // you scroll through the section, not several unrelated animations.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          end: 'bottom 65%',
          scrub: 1,
        },
      })
      tl.fromTo(left, { x: -60 }, { x: 0, opacity: 1, ease: 'none' }, 0)
        .fromTo(right, { x: 60 }, { x: 0, opacity: 1, ease: 'none' }, 0)
        .to(spark, { opacity: 1, scale: 1, ease: 'none' }, 0.5)
        .to(fill, { scaleX: 1, ease: 'none' }, 0)

      return () => {
        tl.scrollTrigger?.kill()
        tl.kill()
      }
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} data-theme="dark" className="relative overflow-hidden py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-bg">
        <div className="absolute left-1/2 top-1/2 h-144 w-xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-deep opacity-25 blur-3xl" />
      </div>

      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-text-muted">One developer, every skill</p>
          <h2 className="mt-3 text-3xl font-semibold text-text sm:text-4xl">
            Where idea meets{' '}
            <span className="text-highlight [text-shadow:0_0_20px_var(--color-highlight)]">code</span>.
          </h2>
          <p className="mt-4 text-text-muted">
            From a rough idea to a shipped, production-grade product — every step happens right here.
          </p>
        </div>
      </Container>

      {/* Full-bleed, not boxed in a Container — this is meant to dominate
          the screen the way the rest of the site's photo backdrops do. */}
      <div className="relative mt-14 h-[70vh] min-h-96 w-full">
        <img
          ref={leftRef}
          src={HUMAN_HAND_IMAGE}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          className="absolute bottom-0 left-0 h-full w-[55%] object-contain object-bottom-left mix-blend-lighten"
        />
        <img
          ref={rightRef}
          src={ROBOT_HAND_IMAGE}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          className="absolute bottom-0 right-0 h-full w-[55%] object-contain object-bottom-right mix-blend-lighten"
        />
        {/* Positioned at roughly where the two fingertips almost meet. */}
        <div
          ref={sparkRef}
          aria-hidden
          className="pointer-events-none absolute flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-48 sm:w-48"
          style={{ left: '50%', top: '28%' }}
        >
          <div
            className="absolute inset-0 rounded-full"
            style={{ background: 'radial-gradient(circle, var(--color-highlight) 0%, transparent 65%)', filter: 'blur(18px)' }}
          />
          <div className="relative h-3 w-3 rounded-full bg-white shadow-[0_0_24px_8px_var(--color-highlight)]" />
        </div>
      </div>

      <Container>
        <div ref={skillsRef} className="relative mx-auto mt-24 max-w-4xl">
          <div aria-hidden className="absolute left-0 right-0 top-8 -z-10 h-px overflow-hidden rounded-full bg-border sm:top-9">
            <div ref={fillRef} className="h-full w-full origin-left bg-accent-deep" />
          </div>
          <div className="flex items-start justify-between gap-4">
            {CONNECTED_SKILLS.map((skill) => (
              <div key={skill.label} data-reveal className="flex max-w-40 flex-col items-center gap-4 text-center">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-accent-deep text-white shadow-[0_0_28px_-6px_var(--color-accent)] sm:h-18 sm:w-18">
                  {skill.icon}
                </span>
                <div>
                  <span className="text-sm font-semibold text-text">{skill.label}</span>
                  <p className="mt-1.5 hidden text-xs leading-relaxed text-text-muted sm:block">{skill.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

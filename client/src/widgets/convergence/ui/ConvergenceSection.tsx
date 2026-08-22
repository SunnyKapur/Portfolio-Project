import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Container } from '@/shared/ui/Container'
import { useScrollReveal } from '@/shared/lib/hooks/useScrollReveal'
import { siteConfig } from '@/shared/config/site'

gsap.registerPlugin(ScrollTrigger)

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
  const leftRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)
  const sparkRef = useRef<HTMLDivElement>(null)
  const skillsRef = useScrollReveal<HTMLDivElement>()

  useLayoutEffect(() => {
    const section = sectionRef.current
    const left = leftRef.current
    const right = rightRef.current
    const spark = sparkRef.current
    if (!section || !left || !right || !spark) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      gsap.set([left, right], { x: 0, opacity: 1 })
      gsap.set(spark, { opacity: 1, scale: 1 })
      return
    }

    gsap.set(spark, { opacity: 0, scale: 0.5 })

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          end: 'center 55%',
          scrub: 1,
        },
      })
      tl.fromTo(left, { x: -90, opacity: 0.5 }, { x: 0, opacity: 1, ease: 'none' }, 0)
        .fromTo(right, { x: 90, opacity: 0.5 }, { x: 0, opacity: 1, ease: 'none' }, 0)
        .to(spark, { opacity: 1, scale: 1, ease: 'none' }, 0.65)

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
        <div
          className="absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
          style={{ background: 'var(--gradient-primary)' }}
        />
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

        <div className="relative mx-auto mt-16 flex h-24 max-w-md items-center justify-between sm:h-32 sm:max-w-lg">
          <div ref={leftRef} className="relative h-20 w-20 shrink-0 sm:h-28 sm:w-28">
            <div
              aria-hidden
              className="absolute -inset-3 rounded-full opacity-50 blur-xl"
              style={{ background: 'var(--gradient-primary)' }}
            />
            <img
              src={siteConfig.avatarUrl}
              alt={siteConfig.name}
              loading="lazy"
              decoding="async"
              className="relative h-full w-full rounded-full object-cover ring-2 ring-accent/60"
            />
          </div>

          <div
            ref={sparkRef}
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-40 sm:w-40"
          >
            <div
              className="absolute inset-0 rounded-full"
              style={{ background: 'radial-gradient(circle, var(--color-highlight) 0%, transparent 65%)', filter: 'blur(14px)' }}
            />
            <div className="relative h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_20px_6px_var(--color-highlight)]" />
          </div>

          <div
            ref={rightRef}
            className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-surface sm:h-28 sm:w-28"
          >
            <div
              aria-hidden
              className="absolute -inset-3 -z-10 rounded-full opacity-50 blur-xl"
              style={{ background: 'var(--gradient-primary)' }}
            />
            <span className="relative font-mono text-2xl font-bold text-accent sm:text-3xl">{'</>'}</span>
          </div>
        </div>

        <div ref={skillsRef} className="relative mx-auto mt-24 max-w-4xl">
          <div
            aria-hidden
            className="absolute left-0 right-0 top-8 -z-10 h-px bg-linear-to-r from-transparent via-accent/40 to-transparent sm:top-9"
          />
          <div className="flex items-start justify-between gap-4">
            {CONNECTED_SKILLS.map((skill) => (
              <div key={skill.label} data-reveal className="flex max-w-40 flex-col items-center gap-4 text-center">
                <span
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-white shadow-[0_0_28px_-6px_var(--color-accent)] sm:h-18 sm:w-18"
                  style={{ background: 'var(--gradient-primary)' }}
                >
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

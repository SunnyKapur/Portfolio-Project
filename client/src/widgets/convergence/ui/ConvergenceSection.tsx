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
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
        <rect x="2.5" y="4" width="19" height="16" rx="2.5" stroke="currentColor" strokeWidth={1.6} />
        <path d="M2.5 8h19" stroke="currentColor" strokeWidth={1.6} />
        <circle cx="5.3" cy="6" r="0.55" fill="currentColor" />
        <circle cx="7.1" cy="6" r="0.55" fill="currentColor" />
        <path d="M8 13.5l2.3 2.3L8 18.1M13 18.1h3.5" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: 'Backend',
    description: 'Node.js APIs and data modeling built to hold up under load.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
        <rect x="2.5" y="3.5" width="19" height="6" rx="1.6" stroke="currentColor" strokeWidth={1.6} />
        <rect x="2.5" y="14" width="19" height="6" rx="1.6" stroke="currentColor" strokeWidth={1.6} />
        <circle cx="6.3" cy="6.5" r="0.65" fill="currentColor" />
        <path d="M9.5 6.5h7" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" />
        <circle cx="6.3" cy="17" r="0.65" fill="currentColor" />
        <path d="M9.5 17h7" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'DevOps',
    description: 'CI/CD, Docker, and cloud deploys that just work.',
    icon: (
      // The infinity loop is the standard DevOps symbol — reads instantly
      // instead of needing a caption, unlike a generic cloud glyph would.
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
        <path
          d="M7 8.5a3.5 3.5 0 1 0 0 7c1.7 0 2.9-1.1 5-3.5 2.1-2.4 3.3-3.5 5-3.5a3.5 3.5 0 1 1 0 7c-1.7 0-2.9-1.1-5-3.5-2.1-2.4-3.3-3.5-5-3.5Z"
          stroke="currentColor"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: 'AI & Tools',
    description: 'LLMs and vector search, built with — not just talked about.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
        <path
          d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"
          fill="currentColor"
          fillOpacity={0.25}
          stroke="currentColor"
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        <path d="M18.5 15.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z" fill="currentColor" />
      </svg>
    ),
  },
]

export function ConvergenceSection() {
  const handsBoxRef = useRef<HTMLDivElement>(null)
  const leftRef = useRef<HTMLImageElement>(null)
  const rightRef = useRef<HTMLImageElement>(null)
  const sparkRef = useRef<HTMLDivElement>(null)
  const burstRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLDivElement>(null)
  const skillsRef = useScrollReveal<HTMLDivElement>()

  useLayoutEffect(() => {
    const handsBox = handsBoxRef.current
    const left = leftRef.current
    const right = rightRef.current
    const spark = sparkRef.current
    const burst = burstRef.current
    const fill = fillRef.current
    const skillsRow = skillsRef.current
    if (!handsBox || !left || !right || !spark || !burst || !fill || !skillsRow) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      gsap.set(left, { x: '29%', opacity: 1 })
      gsap.set(right, { x: '-29%', opacity: 1 })
      gsap.set(spark, { opacity: 1, scale: 1 })
      gsap.set(burst, { opacity: 0 })
      gsap.set(fill, { scaleX: 1 })
      return
    }

    gsap.set([left, right], { opacity: 0.4 })
    gsap.set(spark, { opacity: 0, scale: 0.5 })
    gsap.set(burst, { opacity: 0, scale: 0.4 })
    gsap.set(fill, { scaleX: 0 })

    const ctx = gsap.context(() => {
      // Pinned, not just scoped: without `pin: true`, the box's own
      // scroll-past-the-viewport motion competed with the hands' internal
      // slide-together motion, so scrolling up made the box (and the
      // "separating" motion) rush past the viewport before it was
      // visible — the effect was there in the data but never on screen
      // long enough to see. Pinning holds the box fixed in place for a
      // fixed scroll distance, so the whole close/spark/burst sequence —
      // and its exact reverse on scroll-up — plays out while it's fully
      // visible, the same way the desktop project showcases pin here.
      const handsTl = gsap.timeline({
        scrollTrigger: {
          trigger: handsBox,
          start: 'top top+=80',
          end: '+=1000',
          scrub: 1,
          pin: true,
        },
      })
      // Explicit durations so the position offsets below (0.4, 0.75, 0.9)
      // are honest fractions of the timeline's total length — GSAP tween
      // durations default to 0.5s each, which would otherwise make the
      // total add up to something other than 1 and throw the offsets off.
      // Resting position is x:29%/-29% (of each image's own width), not
      // x:0 — the two images sit apart at rest, which read as the
      // fingers never quite reaching each other. A percentage closes
      // that gap correctly at every viewport width; a fixed-pixel offset
      // undershoots on wider screens because the gap itself scales with
      // viewport width while a flat pixel value doesn't.
      // 29% specifically: the images are sized at h-[52%] of the box
      // (not full-width) to keep both fingertips level — see the img
      // comment below — which leaves a much bigger gap as a *percentage
      // of each image's own (now smaller) width* than the old
      // full-width sizing did (natural gap = viewport width - 2×image
      // width, and that ratio isn't constant when only image width
      // shrinks). A 9.5% offset tuned for the old sizing barely closed
      // a third of this gap; 29% closes it with a light touch overlap.
      handsTl
        .fromTo(left, { x: '-15%' }, { x: '29%', opacity: 1, ease: 'none', duration: 0.5 }, 0)
        .fromTo(right, { x: '15%' }, { x: '-29%', opacity: 1, ease: 'none', duration: 0.5 }, 0)
        .to(spark, { opacity: 1, scale: 1, ease: 'none', duration: 0.3 }, 0.4)
        // The burst is a light spreading outward right at the close
        // moment, on top of the steady spark glow — not just a fade-in.
        .to(burst, { opacity: 1, scale: 1, ease: 'none', duration: 0.15 }, 0.75)
        .to(burst, { opacity: 0, ease: 'none', duration: 0.1 }, 0.9)

      // The skill-connector fill has its own trigger — it fills as that
      // row scrolls into view, independent of the hands above it.
      gsap.to(fill, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: skillsRow,
          start: 'top 90%',
          end: 'top 45%',
          scrub: 1,
        },
      })
    }, handsBox)

    return () => ctx.revert()
  }, [])

  return (
    <section data-theme="dark" className="relative overflow-hidden py-28">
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
          the screen the way the rest of the site's photo backdrops do.
          `bg-bg` here is load-bearing, not decorative: `pin: true` below
          makes GSAP switch this element to `position: fixed` for the
          pinned scroll range, which takes it out of normal flow — the
          section's own ambient background (a separate, non-pinned
          sibling) keeps scrolling normally behind it and no longer
          reliably lines up with a transparent box. Painting the box's
          own background directly removes that dependency entirely.
          The two JPEGs (public/images/hand-*.jpg) were pre-processed
          (a linear remap, input=0 -> output=(8,7,13)) so their
          background is exactly `--color-bg`, not pure #000 — two earlier
          attempts at this (mix-blend-lighten against the page, then a
          flat `bg-black` with edge-fade gradients) both left a visible
          seam because "black" and "the page's actual near-black" aren't
          the same color. Every layer here now shares one literal color,
          so there's no boundary left to seam at all. */}
      <div ref={handsBoxRef} className="relative mt-14 h-[70vh] min-h-96 w-full overflow-hidden bg-bg">
        {/* `h-[52%] w-auto` — height-driven off the BOX's own height (a
            percentage, so it still scales safely with the box regardless
            of viewport width — not `h-full`, which let each image
            balloon past 70% of viewport width and overlap). Sizing by
            *width* instead (an earlier version, capped to 46% each)
            avoided that overlap but caused a different bug: the two
            source photos have slightly different aspect ratios (human
            ~1.52, robot ~1.49), so equal widths produced unequal
            heights, and since both are anchored to the box's bottom
            edge, their top edges — and the fingertips near them — ended
            up at visibly different heights. Equal heights instead
            guarantees both fingertips sit level with each other. */}
        {/* The image's own top edge — where it starts against the box's
            plain background — stayed visible as a faint hard line even
            once both were the exact same nominal color; a decoded JPEG's
            edge doesn't composite pixel-identically against a flat CSS
            fill (compression/scaling introduces a hair of difference a
            single hard cutoff makes obvious). A soft mask fade at the
            top turns that into a gradual blend instead of a line. */}
        <img
          ref={leftRef}
          src={HUMAN_HAND_IMAGE}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          className="absolute bottom-0 left-0 h-[52%] w-auto max-w-none"
          style={{ maskImage: 'linear-gradient(to bottom, transparent, black 60px)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 60px)' }}
        />
        <img
          ref={rightRef}
          src={ROBOT_HAND_IMAGE}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          className="absolute bottom-0 right-0 h-[52%] w-auto max-w-none"
          style={{ maskImage: 'linear-gradient(to bottom, transparent, black 60px)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 60px)' }}
        />
        {/* Positioned at roughly where the two fingertips almost meet. */}
        <div
          ref={sparkRef}
          aria-hidden
          className="pointer-events-none absolute flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-48 sm:w-48"
          style={{ left: '50%', top: '55%' }}
        >
          <div
            className="absolute inset-0 rounded-full"
            style={{ background: 'radial-gradient(circle, var(--color-highlight) 0%, transparent 65%)', filter: 'blur(18px)' }}
          />
          <div className="relative h-3 w-3 rounded-full bg-white shadow-[0_0_24px_8px_var(--color-highlight)]" />
        </div>
        {/* A light spreading outward right at the moment the fingers get
            close — a quick expanding/fading ring layered on top of the
            steady spark glow above, not just a fade-in. */}
        <div
          ref={burstRef}
          aria-hidden
          className="pointer-events-none absolute h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-72 sm:w-72"
          style={{
            left: '50%',
            top: '55%',
            background: 'radial-gradient(circle, var(--color-highlight) 0%, transparent 70%)',
            filter: 'blur(22px)',
          }}
        />
      </div>

      <Container className="relative">
        {/* This row used to sit on flat black — the section's one ambient
            glow lives up near the heading, long scrolled past by here.
            Its own glow + a faint dot-grid (a circuit-board texture,
            self-drawn so there's no external asset to source) gives it
            the same atmosphere as the rest of the page instead of
            reading as a plain, undecorated list. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden">
          <div className="h-96 w-full max-w-3xl rounded-full bg-accent-deep opacity-20 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
              backgroundSize: '22px 22px',
              color: 'var(--color-accent)',
              maskImage: 'radial-gradient(ellipse 60% 100% at center, black, transparent)',
            }}
          />
        </div>

        <div ref={skillsRef} className="relative mx-auto mt-24 max-w-4xl">
          <div aria-hidden className="absolute left-0 right-0 top-8 -z-10 h-px overflow-hidden rounded-full bg-border sm:top-9">
            <div ref={fillRef} className="h-full w-full origin-left bg-accent-deep" />
          </div>
          <div className="flex items-start justify-between gap-4">
            {CONNECTED_SKILLS.map((skill) => (
              <div key={skill.label} data-reveal className="flex max-w-40 flex-col items-center gap-4 text-center">
                <span className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-accent-deep text-white shadow-[0_0_28px_-6px_var(--color-accent)] sm:h-18 sm:w-18">
                  {/* A soft top-left highlight so the badge reads as a
                      glossy, lit surface instead of a flat color swatch. */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0"
                    style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.35), transparent 55%)' }}
                  />
                  <span className="relative">{skill.icon}</span>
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

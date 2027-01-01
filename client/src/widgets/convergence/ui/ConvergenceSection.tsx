import { useLayoutEffect, useRef } from 'react'
import { useNearViewport } from '@/shared/lib/hooks/useNearViewport'
import { useMediaQuery } from '@/shared/lib/hooks/useMediaQuery'
import { Container } from '@/shared/ui/Container'
import { useScrollReveal } from '@/shared/lib/hooks/useScrollReveal'
import { createContactLight } from './contactLight'

// The two JPEG backgrounds match the section. Trim the leading black pixels
// on the robot layer so it cannot cover the other fingertip at full extension.
const HUMAN_HAND_IMAGE = '/images/hand-human.jpg'
const ROBOT_HAND_IMAGE = '/images/hand-robot.jpg'

// The leading edges of the extended index fingers, measured in the source
// JPEGs. Fractions keep these anchors correct at every rendered size.
const HUMAN_TIP_X_FRACTION = 1885 / 1920
const HUMAN_TIP_Y_FRACTION = 172 / 1263
const ROBOT_TIP_X_FRACTION = 20 / 1920
const ROBOT_TIP_Y_FRACTION = 184 / 1286
// The two source JPEGs' real intrinsic aspect ratios (from their width/
// height attributes below) — needed to size the rendered images by a
// *width* cap, not just a height guess. Human's is the wider of the two.
const HUMAN_ASPECT = 1920 / 1263
// Keep both fingers visible around the light.
const TIP_GAP_PX = 16
// Cap the rendered hand size in both wide and narrow viewports.
const MAX_IMAGE_WIDTH_FRACTION = 0.56
const MAX_IMAGE_HEIGHT_FRACTION = 0.92
// How far each hand starts beyond its own resting (x:0, flush-with-the-
// box-edge) position, as a fraction of the box's width — this is what
// gives the hands room to visibly slide in from off-frame as the section
// scrolls into view (matching the reference), instead of starting already
// mostly on-screen. A flat px value doesn't scale right across viewports
// the way a box-width fraction does.
const ENTRANCE_OFFSET_FRACTION = 0.3

const CONNECTED_SKILLS = [
  {
    label: 'Frontend',
    description: 'React and TypeScript interfaces with GSAP and Framer Motion.',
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
    description: 'Node.js APIs, MongoDB and real-time updates with Socket.IO.',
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
    description: 'Docker containers and deployments with GitHub Actions.',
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
    description: 'Language models and vector search.',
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
  const sceneReady = useNearViewport(handsBoxRef)
  const staticScene = useMediaQuery('(prefers-reduced-motion: reduce)')
  const leftRef = useRef<HTMLImageElement>(null)
  const rightRef = useRef<HTMLImageElement>(null)
  const sparkRef = useRef<HTMLCanvasElement>(null)
  const fillRef = useRef<HTMLDivElement>(null)
  const skillsRef = useScrollReveal<HTMLDivElement>()

  useLayoutEffect(() => {
    if (!sceneReady) return
    const handsBox = handsBoxRef.current
    const left = leftRef.current
    const right = rightRef.current
    const spark = sparkRef.current
    const fill = fillRef.current
    const skillsRow = skillsRef.current
    if (!handsBox || !left || !right || !spark || !fill || !skillsRow) return
    const light = createContactLight(spark, handsBox, staticScene)

    // Size both images on resize using the aspect ratios available before decode.
    let frame = 0
    let offset = 0
    let closedX = 0
    let previous = -1
    const clamp = (value: number) => Math.max(0, Math.min(1, value))
    const paint = () => {
      frame = 0
      const viewport = window.innerHeight
      const top = handsBox.getBoundingClientRect().top
      const rowTop = skillsRow.getBoundingClientRect().top
      const progress = staticScene ? 1 : clamp((.85 - top / viewport) / .65)
      const line = staticScene ? 1 : clamp((.9 - rowTop / viewport) / .45)
      fill.style.transform = `scaleX(${line})`
      if (progress === previous) return
      previous = progress

      // A single progress value keeps the arc attached even when scrolling backwards.
      const remaining = (1 - progress) ** 2
      const travel = offset * remaining
      const x = closedX - travel
      left.style.transform = `translate3d(${x}px,0,0)`
      right.style.transform = `translate3d(${-x}px,0,0)`
      left.style.opacity = right.style.opacity = String(1 - .6 * remaining)
      const charge = clamp(1 - travel / Math.max(1, Math.min(60, offset * .3)))
      spark.style.opacity = String(charge)
      light?.update(TIP_GAP_PX + 2 * travel, charge)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const measure = () => {
      const { width, height } = handsBox.getBoundingClientRect()
      const h = Math.min(MAX_IMAGE_WIDTH_FRACTION * width / HUMAN_ASPECT, MAX_IMAGE_HEIGHT_FRACTION * height)
      const leftTip = HUMAN_TIP_X_FRACTION * h * HUMAN_ASPECT
      const rightTip = width - (1 - ROBOT_TIP_X_FRACTION) * h * (1920 / 1286)
      const level = (HUMAN_TIP_Y_FRACTION - ROBOT_TIP_Y_FRACTION) * h / 2
      offset = ENTRANCE_OFFSET_FRACTION * width
      closedX = (rightTip - leftTip - TIP_GAP_PX) / 2
      left.style.height = right.style.height = h + 'px'
      handsBox.style.setProperty('--hand-top', (height - h + Math.abs(level)) + 'px')
      left.style.bottom = level + 'px'
      right.style.bottom = -level + 'px'
      spark.style.left = (leftTip + rightTip) / 2 + 'px'
      spark.style.top = height - h + HUMAN_TIP_Y_FRACTION * h - level + 'px'
      previous = -1
      schedule()
    }
    const resize = new ResizeObserver(measure)
    resize.observe(handsBox)
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener('scroll', schedule, { passive: true })
        schedule()
      } else {
        window.removeEventListener('scroll', schedule)
      }
    }, { rootMargin: '160px' })
    if (!staticScene) {
      observer.observe(handsBox.parentElement!)
      window.addEventListener('resize', schedule)
    }
    measure()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resize.disconnect()
      window.removeEventListener('resize', schedule)
      window.removeEventListener('scroll', schedule)
      light?.dispose()
    }
  }, [skillsRef, sceneReady, staticScene])

  return (
    <section data-theme="dark" className="relative isolate overflow-hidden bg-bg py-28">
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
          `bg-bg` here is load-bearing, not decorative: the two JPEGs
          (public/images/hand-*.jpg) were pre-processed
          (a linear remap, input=0 -> output=(8,7,13)) so their
          background is exactly `--color-bg`, not pure #000 — two earlier
          attempts at this (mix-blend-lighten against the page, then a
          flat `bg-black` with edge-fade gradients) both left a visible
          seam because "black" and "the page's actual near-black" aren't
          the same color. Every layer here now shares one literal color,
          so there's no boundary left to seam at all. */}
      <div ref={handsBoxRef} style={{ visibility: sceneReady ? 'visible' : 'hidden' }}
        className="relative isolate mt-14 h-[min(85vh,65vw)] min-h-60 w-full overflow-hidden bg-bg lg:min-h-120
          before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:z-10 before:h-[calc(var(--hand-top)+60px)]
          before:bg-[linear-gradient(to_bottom,var(--color-bg)_var(--hand-top),transparent)]">
        {/* The scene measurement sets both image heights. The vertical offsets
            align the fingertips within those equally tall frames. */}
        {/* The image's own top edge — where it starts against the box's
            plain background — stayed visible as a faint hard line even
            once both were the exact same nominal color; a decoded JPEG's
            edge doesn't composite pixel-identically against a flat CSS
            fill (compression/scaling introduces a hair of difference a
            single hard cutoff makes obvious). A soft mask fade at the
            top turns that into a gradual blend instead of a line. */}
        {/* Keep these intrinsic sizes in sync with the fingertip measurements. */}
        <img
          ref={leftRef}
          src={sceneReady ? HUMAN_HAND_IMAGE : undefined}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          width={1920}
          height={1263}
          className="absolute bottom-0 left-0 w-auto max-w-none"
        />
        <img
          ref={rightRef}
          src={sceneReady ? ROBOT_HAND_IMAGE : undefined}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          width={1920}
          height={1286}
          className="absolute bottom-0 right-0 w-auto max-w-none"
          style={{ clipPath: `inset(0 0 0 max(0px, calc(${ROBOT_TIP_X_FRACTION * 100}% - 6px)))` }}
        />
        {/* The light stays centred on the measured fingertip midpoint. */}
        <canvas
          ref={sparkRef}
          aria-hidden
          className="pointer-events-none absolute z-20 aspect-[5/3] w-[clamp(300px,44vw,560px)] -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
          style={{ left: '50%', top: '55%' }}
        />
      </div>

      <Container className="relative">
        <div aria-hidden className="pointer-events-none absolute -inset-y-12 inset-x-0 -z-10 flex items-center justify-center overflow-hidden [mask-image:linear-gradient(transparent,black_35%,black_65%,transparent)]">
          <div className="h-96 w-full max-w-4xl opacity-20"
            style={{ background: 'radial-gradient(ellipse closest-side, var(--color-accent-deep) 15%, transparent)' }} />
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
          <div aria-hidden className="absolute inset-x-[12.5%] top-6 -z-10 h-px overflow-hidden rounded-full bg-border sm:top-9">
            <div ref={fillRef} className="h-full w-full origin-left bg-accent-deep motion-safe:transition-transform motion-safe:duration-300" />
          </div>
          <div className="grid grid-cols-4 items-start gap-2 sm:gap-4">
            {CONNECTED_SKILLS.map((skill) => (
              <div key={skill.label} data-reveal className="flex min-w-0 flex-col items-center gap-3 text-center sm:gap-4">
                <span className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-surface text-violet-200 sm:size-18 sm:rounded-2xl">
                  {/* A soft top-left highlight so the badge reads as a
                      glossy, lit surface instead of a flat color swatch. */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0"
                    style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.09), transparent 55%)' }}
                  />
                  <span className="relative">{skill.icon}</span>
                </span>
                <div>
                  <span className="text-xs font-semibold text-text sm:text-sm">{skill.label}</span>
                  <p className="mx-auto mt-1.5 hidden max-w-40 text-xs leading-relaxed text-text-muted sm:block">{skill.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

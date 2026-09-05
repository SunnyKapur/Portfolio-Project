import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Container } from '@/shared/ui/Container'
import { useScrollReveal } from '@/shared/lib/hooks/useScrollReveal'

gsap.registerPlugin(ScrollTrigger)

// Two real hand renders (self-hosted in public/images, already lit in the
// site's own violet on a pure-black backdrop) instead of one flattened
// photo — each is its own element so it can slide in independently on
// scroll. Compositing against the section's own background is handled by
// color-matching (see the pre-processing note below), not blend modes.
// The `<img>`s below DO carry `mix-blend-mode: lighten`, needed for a real
// reason: once the fingertips are close enough to touch, the two
// rectangular image boxes overlap by more than just background, and
// without lighten the later one in the DOM (the robot hand) is a fully
// opaque bitmap that paints straight over the last stretch of the human
// hand's fingertip instead of letting it show through. But a blend mode
// composites against EVERYTHING beneath it in the same stacking context —
// not just its intended sibling — and by default that reaches straight
// through the box's own transparent gaps to the section's ambient glow
// blob several ancestors up, washing the hand out wherever the glow is
// brighter than the hand's own pixels there. `isolate` on the box below
// is what fixes that: it opens a new stacking context so the two images
// only ever blend against each other, and the resulting composited pair
// is then painted normally (not blended) against whatever's behind the
// box. Confirmed by screenshot: without `isolate`, the human hand's
// fingertip rendered as a flat, detail-less translucent wash near the
// spark instead of a normal lit hand.
const HUMAN_HAND_IMAGE = '/images/hand-human.jpg'
const ROBOT_HAND_IMAGE = '/images/hand-robot.jpg'

// Where each fingertip actually sits, as a fraction of the source JPEG's own
// natural width/height — measured once by pixel-scanning the real files
// (first non-background pixel per row in the fingertip band), not
// eyeballed. A fraction survives any render size, unlike a fixed pixel
// offset. The two source photos don't frame the pointing finger at the same
// height (the human tip sits noticeably lower in its frame than the robot
// tip sits in its own) — invisible while the hands were ~300px apart, but
// once the horizontal gap is closed correctly the two tips visibly meet at
// an angle instead of level unless that's also corrected, hence the Y
// fractions alongside X.
const HUMAN_TIP_FRACTION = 0.876
const HUMAN_TIP_Y_FRACTION = 0.595
const ROBOT_TIP_FRACTION = 0.151
const ROBOT_TIP_Y_FRACTION = 0.512
// Extra deliberate upward shift for the robot hand only, as a fraction of
// its own rendered height — see the comment at its one use in
// measureClosedOffsets for why (reduces the robot hand's bulk crowding
// into the human hand's lower fingers once both are sized this large).
const ROBOT_MANUAL_UP_FRACTION = 0.04
// The two source JPEGs' real intrinsic aspect ratios (from their width/
// height attributes below) — needed to size the rendered images by a
// *width* cap, not just a height guess. Human's is the wider of the two.
const HUMAN_ASPECT = 1920 / 1263
// A deliberate small GAP (not overlap) between the two tips at the
// "closed" point — the classic reference look is fingers that almost
// touch with the light glowing in the space between them, not two shapes
// merged into one blob. An earlier version used a few px of *overlap*
// here, which combined with `mix-blend-mode: lighten` on both images (see
// the top-of-file comment) made the two fingertips visibly fuse into a
// single glassy shape with nowhere for the spark to actually sit.
const TIP_GAP_PX = 10
// Each image is sized to whichever is smaller: this fraction of the box's
// *width*, or MAX_IMAGE_HEIGHT_FRACTION of the box's height (computed in
// applyImageSizing, below) — not a flat height percentage. A flat height
// percentage looks fine until it doesn't: each image is anchored flush to
// the box's own outer edge (left-0/right-0), so once its rendered width
// passes roughly half the box's width, the two images already overlap
// before the touch animation even starts, the "close the gap" math goes
// negative, and both hands end up shoved off the box's edges and clipped
// by `overflow-hidden` — asymmetrically, since the two source photos
// aren't framed identically, which is exactly what reads as "not
// parallel." Confirmed by measuring the live DOM at 88% height: the human
// image's left edge sat at x=-153 (153px clipped off images the box) and
// the robot's right edge at x=1593 against a 1440px-wide box. The math
// (see measureClosedOffsets) breaks down entirely past ~0.58 — this stays
// a bit under that ceiling for margin.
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

    // Sizes both images by whichever is smaller: a target fraction of the
    // box's width, or a target fraction of the box's height — see
    // MAX_IMAGE_WIDTH_FRACTION above for why width has to be capped
    // explicitly instead of trusting a flat height percentage. Uses
    // HUMAN_ASPECT (the wider of the two source photos) for the
    // width-cap math so the same resulting height is safe for both
    // images, keeping them the same rendered height (see the img comment
    // below for why that still matters even with per-tip Y-leveling).
    function applyImageSizing() {
      const boxRect = handsBox!.getBoundingClientRect()
      const heightFromWidthCap = (MAX_IMAGE_WIDTH_FRACTION * boxRect.width) / HUMAN_ASPECT
      const heightFromHeightCap = MAX_IMAGE_HEIGHT_FRACTION * boxRect.height
      const heightPx = Math.min(heightFromWidthCap, heightFromHeightCap)
      gsap.set([left, right], { height: heightPx })
    }
    applyImageSizing()

    // Both images are `left-0`/`right-0` `bottom-0`, so their un-transformed
    // ("resting") left edge is always exactly 0 / (boxWidth - ownWidth) by
    // construction — no need to zero out any transform to read it, which
    // means this is safe to call at any time (including from GSAP's
    // `invalidateOnRefresh`, mid-animation, on resize) without disturbing
    // whatever position the tween currently has the hands in. `rect.width`
    // is unaffected by a translateX, so it's always accurate too.
    function measureClosedOffsets() {
      // Re-applied here (not just once on mount) so it's guaranteed to run
      // before the rect reads below on every call, including the calls
      // GSAP makes when `invalidateOnRefresh` re-evaluates these as
      // function-based tween values on a resize — relying on a separate
      // `onRefresh` callback's ordering relative to that re-evaluation
      // isn't something to depend on.
      applyImageSizing()
      const boxRect = handsBox!.getBoundingClientRect()
      const leftRect = left!.getBoundingClientRect()
      const rightRect = right!.getBoundingClientRect()
      const leftTip = HUMAN_TIP_FRACTION * leftRect.width
      const rightTip = boxRect.width - rightRect.width + ROBOT_TIP_FRACTION * rightRect.width
      const gap = rightTip - leftTip
      const closeEach = gap / 2 - TIP_GAP_PX / 2

      // Both images are `bottom-0` at the same rendered height, so their
      // un-transformed top edge is the same line (boxHeight - ownHeight) —
      // any remaining difference in the tips' absolute Y position comes
      // purely from the two source photos framing the finger at different
      // heights within the frame. Leveled the same way as X: split the
      // difference so each hand moves half the distance.
      const leftTipY = boxRect.height - leftRect.height + HUMAN_TIP_Y_FRACTION * leftRect.height
      const rightTipY = boxRect.height - rightRect.height + ROBOT_TIP_Y_FRACTION * rightRect.height
      const levelEach = (leftTipY - rightTipY) / 2

      // A deliberate extra nudge on top of the tip-level math: with both
      // hands sized this large, the robot hand's bulkier palm/knuckle mass
      // (its fingertip sits closer to the middle of its own frame than the
      // human tip sits in its frame, so there's more robot-hand content
      // above the tip) visually crowded into the human hand's lower
      // fingers. Shifting the robot hand up trades a few px of perfect
      // tip-height precision for a cleaner-reading composition — the
      // touch point (below) is computed from where the tips actually end
      // up, not the pre-nudge ideal, so the spark still sits exactly
      // between them.
      const robotManualUpPx = ROBOT_MANUAL_UP_FRACTION * rightRect.height
      const finalLeftLevelY = -levelEach
      const finalRightLevelY = levelEach - robotManualUpPx

      // Where the spark/burst glow should actually sit: the midpoint of
      // where the two tips actually land once closed (using the real,
      // nudge-inclusive final Y offsets above, not the idealized level
      // ones) — expressed as a % of the box so it stays correct as the box
      // itself resizes, instead of the flat `50%`/`55%` guess this
      // replaced (visibly off-center once the hands actually reach all the
      // way in instead of stopping ~300px short).
      const touchXPercent = ((leftTip + rightTip) / 2 / boxRect.width) * 100
      const touchYPercent = ((leftTipY + finalLeftLevelY + (rightTipY + finalRightLevelY)) / 2 / boxRect.height) * 100

      return {
        leftClosedX: closeEach,
        rightClosedX: -closeEach,
        leftLevelY: finalLeftLevelY,
        rightLevelY: finalRightLevelY,
        touchXPercent,
        touchYPercent,
      }
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      const { leftClosedX, rightClosedX, leftLevelY, rightLevelY, touchXPercent, touchYPercent } = measureClosedOffsets()
      gsap.set(left, { x: leftClosedX, y: leftLevelY, opacity: 1 })
      gsap.set(right, { x: rightClosedX, y: rightLevelY, opacity: 1 })
      gsap.set([spark, burst], { left: `${touchXPercent}%`, top: `${touchYPercent}%` })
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
      // Not pinned — the hands slide in and meet as the section scrolls
      // through the viewport normally, same as the reference: the heading
      // above scrolls away on its own (it's just a normal sibling in
      // document flow, nothing special needed for that), while the hands
      // travel from off-frame at the box's own edges to their touch point,
      // scrubbed against that same natural scroll. `start`/`end` are
      // viewport-percentage based (not the old pinned version's fixed
      // '+=1000' px) so the reveal always spans a sensible portion of the
      // scroll regardless of how tall the box itself ends up being.
      // `invalidateOnRefresh` re-runs the function-based x/y values below on
      // every ScrollTrigger refresh (window resize included), so the
      // measured close offsets stay correct instead of freezing in
      // whatever they were on first paint.
      const handsTl = gsap.timeline({
        scrollTrigger: {
          trigger: handsBox,
          start: 'top 85%',
          end: 'top 20%',
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })
      // Explicit durations so the position offsets below (0.4, 0.75, 0.9)
      // are honest fractions of the timeline's total length — GSAP tween
      // durations default to 0.5s each, which would otherwise make the
      // total add up to something other than 1 and throw the offsets off.
      // The `x`/`y` targets are functions (real measured pixel offsets from
      // measureClosedOffsets, re-evaluated on every refresh via
      // invalidateOnRefresh above), not a tuned percentage — a flat
      // percentage of each image's own width doesn't work here at all: see
      // applyImageSizing above for why the images are sized off a *cap on
      // rendered width*, not a flat percentage of the box. Equal rendered
      // height does NOT mean equal fingertip height, though — the `y` values are a
      // separate, constant leveling correction (same value for the "from"
      // and "to" of each fromTo — it isn't part of the entrance motion, just
      // always-on) because the two source photos frame the pointing finger
      // at different heights within their own frame.
      handsTl
        .fromTo(
          left,
          {
            x: () => measureClosedOffsets().leftClosedX - ENTRANCE_OFFSET_FRACTION * handsBox!.getBoundingClientRect().width,
            y: () => measureClosedOffsets().leftLevelY,
          },
          { x: () => measureClosedOffsets().leftClosedX, y: () => measureClosedOffsets().leftLevelY, opacity: 1, ease: 'none', duration: 0.5 },
          0,
        )
        .fromTo(
          right,
          {
            x: () => measureClosedOffsets().rightClosedX + ENTRANCE_OFFSET_FRACTION * handsBox!.getBoundingClientRect().width,
            y: () => measureClosedOffsets().rightLevelY,
          },
          { x: () => measureClosedOffsets().rightClosedX, y: () => measureClosedOffsets().rightLevelY, opacity: 1, ease: 'none', duration: 0.5 },
          0,
        )
        // Positions the spark/burst glow exactly at the midpoint of the two
        // closed fingertips — a `.set` (not animated) so it just needs to
        // land in the right place once per invalidate, same as the hands.
        .set(
          [spark, burst],
          {
            left: () => `${measureClosedOffsets().touchXPercent}%`,
            top: () => `${measureClosedOffsets().touchYPercent}%`,
          },
          0,
        )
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
          `bg-bg` here is load-bearing, not decorative: the two JPEGs
          (public/images/hand-*.jpg) were pre-processed
          (a linear remap, input=0 -> output=(8,7,13)) so their
          background is exactly `--color-bg`, not pure #000 — two earlier
          attempts at this (mix-blend-lighten against the page, then a
          flat `bg-black` with edge-fade gradients) both left a visible
          seam because "black" and "the page's actual near-black" aren't
          the same color. Every layer here now shares one literal color,
          so there's no boundary left to seam at all. */}
      <div ref={handsBoxRef} className="relative isolate mt-14 h-[85vh] min-h-120 w-full overflow-hidden bg-bg">
        {/* No `h-*` sizing class here on purpose — `applyImageSizing` in the
            effect above sets an explicit `height` in px on both images,
            capped by whichever of MAX_IMAGE_WIDTH_FRACTION/
            MAX_IMAGE_HEIGHT_FRACTION binds first. A flat height percentage
            (e.g. `h-[88%]`, an earlier version) looks fine right up until
            it doesn't: each image is anchored flush to the box's own outer
            edge, so once its rendered *width* passes roughly half the
            box's width the two images already overlap before the touch
            animation even starts, and the "close the gap" math in
            measureClosedOffsets goes negative — both hands get shoved
            past the box's edges and clipped by `overflow-hidden`,
            asymmetrically, since the two source photos aren't framed
            identically. That's what "not parallel" turned out to be,
            confirmed by measuring the live DOM at 88% height: the human
            image's left edge sat at x=-153 against a 1440px-wide box.
            Both images still get the SAME rendered height (both capped by
            HUMAN_ASPECT, the wider of the two source photos, so the same
            height is safe for both) — that keeps their frames' top edges
            level, though NOT the fingertips themselves; that's the
            separate leftLevelY/rightLevelY correction below, needed
            because the two source photos frame the pointing finger at a
            different height within their own frame regardless of how
            the frames themselves are sized. */}
        {/* The image's own top edge — where it starts against the box's
            plain background — stayed visible as a faint hard line even
            once both were the exact same nominal color; a decoded JPEG's
            edge doesn't composite pixel-identically against a flat CSS
            fill (compression/scaling introduces a hair of difference a
            single hard cutoff makes obvious). A soft mask fade at the
            top turns that into a gradual blend instead of a line. */}
        {/* Explicit width/height (the source JPEGs' real intrinsic size) —
            without them the browser has no aspect ratio to size `w-auto`
            against until the lazy-loaded image data actually arrives, so
            it renders at 0 width for a moment. The fingertip-touch math in
            the effect above reads this element's rendered width the
            instant the component mounts; a 0-width read there froze the
            "closed" offset at a meaningless value (half the box width)
            forever, since nothing re-triggered the measurement once the
            image finished loading. */}
        <img
          ref={leftRef}
          src={HUMAN_HAND_IMAGE}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          width={1920}
          height={1263}
          className="absolute bottom-0 left-0 w-auto max-w-none mix-blend-lighten"
          style={{ maskImage: 'linear-gradient(to bottom, transparent, black 60px)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 60px)' }}
        />
        <img
          ref={rightRef}
          src={ROBOT_HAND_IMAGE}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          width={1920}
          height={1286}
          className="absolute bottom-0 right-0 w-auto max-w-none mix-blend-lighten"
          style={{ maskImage: 'linear-gradient(to bottom, transparent, black 60px)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 60px)' }}
        />
        {/* left/top here are just a pre-JS fallback (useLayoutEffect
            overwrites them before paint) — the real position is computed
            from the measured fingertip midpoint, see measureClosedOffsets
            in the effect above. A flat guess here previously sat visibly
            off the actual touch point once the hands closed the real
            gap instead of stopping ~300px short of it. */}
        <div
          ref={sparkRef}
          aria-hidden
          className="pointer-events-none absolute flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-48 sm:w-48"
          style={{ left: '50%', top: '55%' }}
        >
          <div
            className="absolute inset-0 rounded-full"
            style={{ background: 'radial-gradient(circle, var(--color-accent) 0%, transparent 65%)', filter: 'blur(18px)' }}
          />
          <div className="relative h-3 w-3 rounded-full bg-white shadow-[0_0_24px_8px_var(--color-accent)]" />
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
            background: 'radial-gradient(circle, var(--color-accent) 0%, transparent 70%)',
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

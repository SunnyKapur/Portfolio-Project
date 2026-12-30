import gsap from 'gsap'

interface Transition {
  stage: HTMLElement
  incoming: HTMLElement
  outgoing: HTMLElement
  id: string
  direction: number
  complete: () => void
}

// The skyline is one continuous clip path, so there is only one copy of the cover.
function waveform(progress: number, direction: number) {
  const points = ['0% 100%']
  const bars = 20
  for (let i = 0; i < bars; i++) {
    const order = direction > 0 ? i : bars - 1 - i
    const delay = order / bars * .24 + .23 * Math.abs(Math.sin(i * 4.6 + 1))
    const phase = Math.max(0, Math.min(1, (progress - delay) / .52))
    const height = 100 * (1 - phase * phase * (3 - 2 * phase))
    points.push(`${i * 5}% ${height}%`, `${(i + 1) * 5}% ${height}%`)
  }
  return 'polygon(' + points.join(',') + ',100% 100%)'
}

export function projectTransition({ stage, incoming, outgoing, id, direction: d, complete }: Transition) {
  const timeline = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: complete })
  const picture = incoming.querySelector('.slide-picture')!
  const lines = incoming.querySelectorAll('.slide-copy > *')
  const fx = stage.querySelector('.slide-fx')!
  const first = incoming === outgoing
  gsap.set(incoming, { visibility: 'visible', zIndex: 2 })
  if (!first) {
    gsap.set(outgoing, { visibility: 'visible', zIndex: 1 })
    timeline.to(outgoing.querySelector('.slide-copy'), { y: -24, opacity: 0, duration: .24 }, 0)
      .to(outgoing.querySelector('.slide-picture'), { scale: 1.08, duration: .75 }, 0)
      .set(outgoing, { visibility: 'hidden' }, .85)
  }

  // The header and project controls stay outside these transitions.
  switch (id) {
    case 'gramsabha-news-cms': {
      // The next sheet rolls off a printing press.
      timeline.from(incoming, {
        yPercent: 106 * d, rotation: -4 * d, transformOrigin: 'left center',
        duration: .73, ease: 'power3.inOut',
      }, 0)
        .from(picture, { yPercent: -12 * d, scale: 1.25, duration: 1.05 }, 0)
        .from(lines, { y: 28, opacity: 0, rotationX: -65, transformPerspective: 650,
          transformOrigin: '50% 100%', stagger: .066, duration: .44 }, .37)
      break
    }
    case 'harishanti-medical-college': {
      // Focus the lens on the subject, then widen the aperture to fill the frame.
      const x = stage.clientWidth <= 900 ? 65 : 72
      const y = stage.clientWidth <= 900 ? 26 : 40
      const radius = Math.hypot(stage.clientWidth * x / 100, stage.clientHeight * (1 - y / 100))
      const center = ' at ' + x + '% ' + y + '%)'
      timeline.fromTo(incoming, { clipPath: 'circle(0px' + center },
        { clipPath: 'circle(' + Math.ceil(radius) + 'px' + center, duration: .8, ease: 'power2.inOut' }, 0)
        .from(picture, { scale: 1.42, transformOrigin: x + '% 50%', duration: .98 }, 0)
        .fromTo(fx, { left: x + '%', top: y + '%', scale: .01, opacity: 1 },
          { scale: radius / 100, duration: .8, ease: 'power2.inOut' }, 0)
        .to(fx, { opacity: 0, duration: .24 }, .51)
        .from(lines, { scale: .93, transformOrigin: 'left center', opacity: 0, stagger: .06, duration: .46 }, .39)
      break
    }
    case 'personal-twilio-dialer': {
      const wave = { progress: 0 }
      const clip = gsap.quickSetter(incoming, 'clipPath')
      gsap.set(incoming, { clipPath: waveform(0, d) })
      timeline.to(wave, {
        progress: 1, duration: .81, ease: 'none',
        onUpdate: () => clip(waveform(wave.progress, d)),
      }, 0)
        .from(picture, { scale: 1.13, duration: .95 }, 0)
        .from(lines, { y: 48, opacity: 0, ease: 'back.out(1.4)', stagger: .045, duration: .49 }, .35)
      break
    }
    case 'live-cricket-score': {
      // A diagonal sweep travels in the direction of the swipe.
      const edge = stage.querySelector('.slide-glint')!
      timeline.fromTo(edge, { xPercent: d * 57.5, opacity: 1 },
        { xPercent: -d * 57.5, duration: .66, ease: 'power3.inOut' }, 0)
        .set(edge, { opacity: 0 }, .66)
        .fromTo(incoming, {
          clipPath: d > 0 ? 'polygon(115% 0,115% 0,100% 100%,100% 100%)'
            : 'polygon(0% 0,0% 0,-15% 100%,-15% 100%)',
        }, { clipPath: 'polygon(0% 0,115% 0,100% 100%,-15% 100%)', duration: .66, ease: 'power3.inOut' }, 0)
        .from(picture, { scale: 1.25, xPercent: 10 * d, duration: .94 }, 0)
        .from(lines, { xPercent: 32 * d, skewX: -12 * d, opacity: 0, stagger: .05, duration: .46 }, .31)
      break
    }
    case 'bidnaam': {
      // Deal the new project over the previous one like an auction card.
      if (!first) timeline.to(outgoing, { scale: .88, rotation: -4 * d, borderRadius: 36, duration: .58 }, 0)
      timeline.from(incoming, {
        xPercent: 112 * d, yPercent: 9, rotation: 11 * d, scale: .75, borderRadius: 42,
        duration: .81, ease: 'power3.inOut',
      }, 0)
        .from(lines, { x: 52 * d, opacity: 0, stagger: .055, duration: .45 }, .34)
      break
    }
    default: {
      // Unfold the tax dashboard from a narrow horizontal strip.
      timeline.fromTo(incoming, { clipPath: 'inset(49.9% 50% round 18px)' },
        { clipPath: 'inset(49.5% 5% round 18px)', duration: .26, ease: 'power2.inOut' }, 0)
        .to(incoming, { clipPath: 'inset(0% 0% round 0px)', duration: .52, ease: 'power3.inOut' }, .26)
        .from(picture, { scale: 1.18, duration: 1 }, 0)
        .from(lines, { yPercent: -40 * d, opacity: 0, stagger: { each: .06, from: 'center' }, duration: .5 }, .38)
    }
  }
  // Release the pixel-based aperture after the reveal, including on resize.
  timeline.set(incoming, { clipPath: 'none' }, .83)
}

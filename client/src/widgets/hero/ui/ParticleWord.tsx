import { useEffect, useRef } from 'react'
import { useMediaQuery } from '@/shared/lib/hooks/useMediaQuery'

const padding = 120
const sweep = 0.48

function makeDust(word: HTMLElement, baseline: number, text: string, origin: number) {
  const style = getComputedStyle(word)
  const mask = document.createElement('canvas')
  const width = mask.width = word.offsetWidth
  const height = mask.height = word.offsetHeight
  const brush = mask.getContext('2d')
  if (!brush || !width || !height) return
  brush.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
  brush.letterSpacing = style.letterSpacing
  brush.fillText(text, 0, baseline)
  const pixels = brush.getImageData(0, 0, width, height).data
  const radius = Math.max(origin, width - origin)
  const step = Math.ceil(height / 65)
  const distance = Math.min(height, padding * 0.88)
  const grains = []
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const alpha = pixels[(y * width + x) * 4 + 3] / 255
      if (!alpha) continue
      const weight = Math.random()
      const side = Math.tanh((x - origin) / (height * 0.45))
      grains.push({
        x, y, alpha,
        delay: sweep * Math.abs(x - origin) / radius,
        dx: distance * (side * 0.21 + (Math.random() - 0.5) * 0.72),
        dy: distance * (Math.random() * 0.82 - 0.61 + weight * 0.16),
        phase: Math.random() * Math.PI * 2,
        speed: (1.6 - weight) * (0.8 + Math.random() * 0.65),
        size: step * (0.45 + weight * 0.62),
      })
    }
  }
  if (grains.length) return { grains, radius, origin, width, height, distance, color: style.color }
}

export function ParticleWord({ children }: { children: string }) {
  const word = useRef<HTMLElement>(null)
  const label = useRef<HTMLSpanElement>(null)
  const marker = useRef<HTMLSpanElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    const el = word.current
    const span = label.current
    const baseline = marker.current
    const surface = canvas.current
    const ctx = surface?.getContext('2d')
    if (reduced || !el || !span || !baseline || !surface || !ctx) return

    let dust: ReturnType<typeof makeDust>
    let progress = 0
    let target = 0
    let last = 0
    let frame = 0
    let timer = 0
    let time = 0
    let pointerX = 0
    let pointerY = 0
    let wakeX = 0
    let wakeY = 0

    const reset = () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      span.style.clipPath = ''
      span.style.opacity = ''
      surface.width = 0
      dust = undefined
      progress = 0
      time = 0
    }

    const draw = (now: number) => {
      if (!dust) return
      const elapsed = Math.max(0, now - last)
      last = now
      progress = target ? Math.min(1, progress + elapsed / 1150) : Math.max(0, progress - elapsed / 780)
      if (!progress && !target) return reset()

      // Cut the scattered region out of the real text while keeping its hit area intact.
      const { grains, origin, radius, width, height, distance } = dust
      if (progress < sweep) {
        const reach = radius * progress / sweep
        const left = Math.max(0, origin - reach)
        const right = Math.min(width, origin + reach)
        span.style.opacity = '1'
        span.style.clipPath = `polygon(0 0, ${left}px 0, ${left}px 100%, ${right}px 100%, ${right}px 0, 100% 0, 100% 100%, 0 100%)`
      } else if (span.style.opacity !== '0') {
        span.style.opacity = '0'
      }

      // Air keeps moving independently of the reveal, even with a stationary cursor.
      time += Math.min(elapsed, 64) / 1000
      const follow = 1 - Math.exp(-elapsed / 115)
      wakeX += (pointerX - wakeX) * follow
      wakeY += (pointerY - wakeY) * follow
      const reachSq = distance * distance * 0.17
      ctx.clearRect(-padding, -padding, width + 2 * padding, height + 2 * padding)
      for (const grain of grains) {
        if (progress <= grain.delay) continue
        const t = (progress - grain.delay) / (1 - grain.delay)
        const spread = t * (2 - t)
        const phase = grain.phase + time * grain.speed
        const current = grain.x / distance * 2.2 - time * 1.35
        const lift = Math.sin(phase)
        const wind = Math.sin(current + grain.y / distance * 2 + lift * 0.6)
        const x = grain.x + spread * (grain.dx + distance * (0.23 * Math.cos(phase) + 0.15 * wind))
        const y = grain.y + spread * (grain.dy + distance * (0.15 * lift + 0.14 * Math.cos(current + wind)))
        const dx = x - wakeX
        const dy = y - wakeY
        const falloff = reachSq / (reachSq + dx * dx + dy * dy)
        const push = spread * falloff * falloff
        ctx.globalAlpha = grain.alpha * (1 - spread * (0.63 + 0.12 * lift))
        ctx.fillRect(x + dx * push, y + dy * push, grain.size, grain.size)
      }
      frame = requestAnimationFrame(draw)
    }

    // Reverse the spread without rewinding the air motion.
    const animate = (to: number) => {
      cancelAnimationFrame(frame)
      target = to
      last = performance.now()
      frame = requestAnimationFrame(draw)
    }
    const track = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      pointerX = event.clientX - rect.left
      pointerY = event.clientY - rect.top
    }
    const scatter = (event: PointerEvent) => {
      if (document.hidden) return
      track(event)
      if (!dust) {
        wakeX = pointerX
        wakeY = pointerY
        dust = makeDust(el, baseline.offsetTop, children, pointerX)
        if (!dust) return
        const scale = Math.min(2, window.devicePixelRatio)
        surface.width = Math.ceil((dust.width + padding * 2) * scale)
        surface.height = Math.ceil((dust.height + padding * 2) * scale)
        ctx.scale(scale, scale)
        ctx.translate(padding, padding)
        ctx.fillStyle = dust.color
      }
      clearTimeout(timer)
      animate(1)
      if (event.pointerType !== 'mouse') timer = window.setTimeout(() => animate(0), 1350)
    }
    const enter = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') scatter(event)
    }
    const tap = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') scatter(event)
    }
    const leave = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && dust) animate(0)
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) reset()
    })
    observer.observe(el)
    el.addEventListener('pointerenter', enter)
    el.addEventListener('pointermove', track)
    el.addEventListener('pointerdown', tap)
    el.addEventListener('pointerleave', leave)
    el.addEventListener('pointercancel', reset)
    window.addEventListener('resize', reset)
    document.addEventListener('visibilitychange', reset)
    return () => {
      reset()
      observer.disconnect()
      el.removeEventListener('pointerenter', enter)
      el.removeEventListener('pointermove', track)
      el.removeEventListener('pointerdown', tap)
      el.removeEventListener('pointerleave', leave)
      el.removeEventListener('pointercancel', reset)
      window.removeEventListener('resize', reset)
      document.removeEventListener('visibilitychange', reset)
    }
  }, [children, reduced])

  return (
    <em ref={word} className="relative inline-block whitespace-nowrap text-violet-300 not-italic">
      <span ref={label} className="inline-block">{children}</span>
      <span ref={marker} aria-hidden className="inline-block" />
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute max-w-none"
        style={{ top: -padding, left: -padding, width: `calc(100% + ${padding * 2}px)`, height: `calc(100% + ${padding * 2}px)` }} />
    </em>
  )
}

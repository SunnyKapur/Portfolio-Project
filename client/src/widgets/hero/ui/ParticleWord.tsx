import { useEffect, useRef } from 'react'
import { useMediaQuery } from '@/shared/lib/hooks/useMediaQuery'

export function ParticleWord({ children }: { children: string }) {
  const word = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    const el = word.current
    const surface = canvas.current
    const ctx = surface?.getContext('2d')
    if (!el || !surface || !ctx || reduced) return
    let cancel = 0
    let playing = false
    const padding = 58

    function scatter(event: PointerEvent) {
      if (!el || !surface || !ctx || playing || document.hidden) return
      const rect = el.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > innerHeight) return
      const style = getComputedStyle(el)
      const origin = padding + event.clientX - rect.left
      const w = surface.width = Math.ceil(rect.width) + padding * 2
      const h = surface.height = Math.ceil(rect.height) + padding * 2
      ctx.font = style.fontWeight + ' ' + style.fontSize + ' ' + style.fontFamily
      ctx.letterSpacing = style.letterSpacing
      ctx.textBaseline = 'middle'
      ctx.fillText(children, padding, h / 2)
      const pixels = ctx.getImageData(0, 0, w, h).data
      ctx.clearRect(0, 0, w, h)
      const reach = Math.min(1, rect.height / 85)
      const particles: { x: number; y: number; dx: number; dy: number; size: number }[] = []
      const step = w > 360 ? 4 : 3
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          if (pixels[(y * w + x) * 4 + 3] > 128) {
            const side = x < origin ? -1 : 1
            particles.push({ x, y, dx: side * (4 + Math.random() * 19) * reach, dy: (Math.random() * 57 - 38) * reach, size: 0.8 + Math.random() * 1.35 })
          }
        }
      }
      playing = true
      const start = performance.now()
      function draw(now: number) {
        if (!ctx || !el) return
        const t = Math.min(1, Math.max(0, (now - start) / 1050))
        ctx.clearRect(0, 0, w, h)
        if (t >= 1 || document.hidden) {
          playing = false
          return
        }
        for (const p of particles) {
          const phase = t * 1.8 - Math.abs(p.x - origin) / rect.width * 0.8
          if (phase <= 0 || phase >= 1) continue
          const progress = Math.sin(Math.PI * phase)
          ctx.globalAlpha = progress * 0.9
          ctx.fillStyle = Math.abs(p.dx) > 12 ? '#91eaff' : p.dy < 0 ? '#eee6ff' : '#a885ff'
          ctx.fillRect(p.x + p.dx * progress, p.y + p.dy * progress, p.size, p.size)
        }
        cancel = requestAnimationFrame(draw)
      }
      cancel = requestAnimationFrame(draw)
    }

    el.addEventListener('pointerenter', scatter)
    el.addEventListener('pointerdown', scatter)
    return () => {
      cancelAnimationFrame(cancel)
      ctx.clearRect(0, 0, surface.width, surface.height)
      el.removeEventListener('pointerenter', scatter)
      el.removeEventListener('pointerdown', scatter)
    }
  }, [children, reduced])

  return (
    <em ref={word} className="relative inline-block whitespace-nowrap text-violet-300 not-italic">
      {children}
      <canvas ref={canvas} className="pointer-events-none absolute -inset-[58px] h-[calc(100%+116px)] w-[calc(100%+116px)]" aria-hidden />
    </em>
  )
}

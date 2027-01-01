// Each animation paints only while playing, over the real responsive image.
import type { Material } from './coverEffects'
import { paperBurn } from './paperBurn'

type Context = CanvasRenderingContext2D
type Point = { x: number; y: number }
const tau = Math.PI * 2
const clamp = (n: number) => Math.min(1, Math.max(0, n))

function glass(ctx: Context, photo: HTMLCanvasElement, origin: Point) {
  const { width: w, height: h } = photo
  const fragments: { path: Path2D; x: number; y: number; speed: number; spin: number; delay: number }[] = []
  const rays = 19
  let inner = Array<Point>(rays).fill(origin)
  // Adjacent wedges share their vertices so cracks start at the impact point.
  for (const radius of [0.08, 0.22, 0.46, 0.84, 1.8]) {
    const outer = inner.map((_, i) => {
      const a = tau * (i + Math.random() * 0.32) / rays
      const r = radius * Math.hypot(w, h) * (0.74 + Math.random() * 0.26)
      return { x: origin.x + Math.cos(a) * r, y: origin.y + Math.sin(a) * r }
    })
    inner.forEach((a, i) => {
      const j = (i + 1) % rays
      const b = inner[j], c = outer[j], d = outer[i]
      for (const [u, v, z] of a === b ? [[a, c, d]] : [[a, b, c], [a, c, d]]) {
        const x = (u.x + v.x + z.x) / 3, y = (u.y + v.y + z.y) / 3
        const path = new Path2D()
        path.moveTo(u.x, u.y)
        path.lineTo(v.x, v.y)
        path.lineTo(z.x, z.y)
        path.closePath()
        const delay = .22 * clamp(Math.hypot(x-origin.x,y-origin.y) / Math.hypot(w,h))
        fragments.push({ path, x, y, delay, speed: 0.45 + Math.random(), spin: (Math.random() - 0.5) * 5 })
      }
    })
    inner = outer
  }

  return (t: number) => {
    ctx.fillStyle = 'rgba(8,5,22,' + (0.82 * (1 - t) ** 2) + ')'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#e0e7ff'
    for (const { x, y, speed, spin, path, delay } of fragments) {
      const age = t - delay
      const p = clamp((age - .09) / (.91 - delay))
      ctx.save()
      ctx.translate(x + (x - origin.x) * p * speed, y + (y - origin.y) * p * speed + h * (1.7 * p * p - 0.32 * p * speed))
      ctx.rotate(spin * p)
      ctx.scale(Math.cos(p * speed * 4), 1)
      ctx.translate(-x, -y)
      ctx.globalAlpha = clamp((1 - p) * 3)
      ctx.clip(path)
      ctx.drawImage(photo, 0, 0)
      const glint = Math.abs(Math.sin(p * spin * 4)) ** 8
      ctx.fillStyle = 'rgba(210,229,255,' + glint * .42 + ')'
      ctx.fillRect(0, 0, w, h)
      if (age > 0) {
        ctx.lineWidth = .3 + clamp(age * 14) * (1.1 + glint)
        ctx.stroke(path)
      }
      ctx.restore()
    }
  }
}

// Bend strips of the photo under a moving highlight.
function silk(ctx: Context, photo: HTMLCanvasElement, origin: Point) {
  const { width: w, height: h } = photo
  const direction = origin.x < w / 2 ? -1 : 1
  return (t: number) => {
    const fold = w * (.5 + direction * (t*t*(3-2*t) - .5) * 1.8)
    const strength = Math.sin(Math.PI * t)
    const strip = Math.max(2, Math.ceil(w / 160))
    for (let x = 0; x < w; x += strip) {
      const d = (x - fold) / (.16 * w)
      const echo = d + direction * 1.7
      const wave = strength * (Math.exp(-d*d) + .34*Math.exp(-echo*echo*1.6))
      const inset = h * .05 * wave
      ctx.drawImage(photo, x, inset, strip, h - 2 * inset, x, 0, strip, h)
      const slope = strength * (d*Math.exp(-d*d) + .54*echo*Math.exp(-echo*echo*1.6))
      ctx.fillStyle = slope < 0 ? '#26104a' : '#fff4eb'
      ctx.globalAlpha = Math.abs(slope) * .68
      ctx.fillRect(x, 0, strip, h)
      ctx.globalAlpha = 1
    }
  }
}

function ripple(ctx: Context, photo: HTMLCanvasElement, origin: Point) {
  const { width: w, height: h } = photo
  const source = photo.getContext('2d')!.getImageData(0, 0, w, h)
  const dest = ctx.createImageData(w, h)
  const size = Math.min(w, h)
  const radius = Math.hypot(Math.max(origin.x, w-origin.x), Math.max(origin.y, h-origin.y))
  const distances = new Float32Array(w * h)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) distances[y * w + x] = Math.hypot(x - origin.x, y - origin.y)
  }
  // Compute refraction once per radial distance instead of once per pixel.
  const shift = new Float32Array(Math.ceil(radius) + 1)
  const light = new Float32Array(shift.length)
  return (t: number) => {
    for (let d = 0; d < shift.length; d++) {
      const a = (d - radius * t * 1.13) / size
      const envelope = Math.exp(-a*a*(a > 0 ? 58 : 10)) * (1-t)**1.4
      const phase = a*45 - a*a*22
      shift[d] = Math.sin(phase) * size * .025 * envelope / Math.max(1, d)
      light[d] = Math.cos(phase) * 40 * envelope
    }
    for (let y = 0, i = 0; y < h; y++) {
      for (let x = 0; x < w; x++, i++) {
        const d = distances[i] | 0
        const sx = Math.min(w - 1, Math.max(0, Math.round(x + (x - origin.x) * shift[d])))
        const sy = Math.min(h - 1, Math.max(0, Math.round(y + (y - origin.y) * shift[d])))
        const j = (sy * w + sx) * 4
        for (let c = 0; c < 3; c++) dest.data[i * 4 + c] = source.data[j + c] + light[d]
        dest.data[i * 4 + 3] = 255
      }
    }
    ctx.putImageData(dest, 0, 0)
  }
}

function dissolve(ctx: Context, photo: HTMLCanvasElement, origin: Point) {
  const { width: w, height: h } = photo
  const mask = document.createElement('canvas')
  mask.width = w
  mask.height = h
  const ink = mask.getContext('2d')!
  ink.filter = 'grayscale(1) contrast(1.35)'
  ink.drawImage(photo, 0, 0)
  ink.filter = 'none'
  ink.globalCompositeOperation = 'source-atop'
  ink.fillStyle = '#31158777'
  ink.fillRect(0, 0, w, h)
  ink.globalCompositeOperation = 'destination-out'
  const radius = Math.hypot(Math.max(origin.x, w - origin.x), Math.max(origin.y, h - origin.y))
  const drops = Array.from({ length: 210 }, () => ({
    a: Math.random() * tau, r: Math.random() * radius, size: (0.01 + Math.random() ** 2 * 0.14) * h,
  }))
  return (t: number) => {
    const r = (1 - (1-t)**1.65) * radius * 1.09
    // Overlapping pools leave an irregular, soft ink edge and small satellite drops.
    ink.shadowColor = '#000'
    ink.shadowBlur = 4
    ink.beginPath()
    for (let i=0; i<144; i++) {
      const a = tau*i/144
      const edge = r * (1 + .034*Math.sin(7*a) + .022*Math.cos(13*a) + .015*Math.sin(29*a))
      ink.lineTo(origin.x + Math.cos(a)*edge, origin.y + Math.sin(a)*edge)
    }
    ink.closePath()
    for (const drop of drops) {
      const age = (r - drop.r) / h
      if (age < -0.24 || age > 0.16) continue
      const x = origin.x + Math.cos(drop.a) * drop.r
      const y = origin.y + Math.sin(drop.a) * drop.r
      const radius = drop.size * clamp(1 + age * 4.2) ** 2
      ink.moveTo(x + radius, y)
      ink.arc(x, y, radius, 0, tau)
    }
    // Blur the combined silhouette once instead of blurring every drop.
    ink.fill()
    ctx.drawImage(mask, 0, 0)
  }
}

function portal(ctx: Context, photo: HTMLCanvasElement, origin: Point) {
  const { width: w, height: h } = photo
  const stars = Array.from({ length: 210 }, () => ({ a: Math.random() * tau, z: Math.random() }))
  return (t: number) => {
    const radius = Math.hypot(Math.max(origin.x,w-origin.x), Math.max(origin.y,h-origin.y))
    const r = radius * (.04 + 1.07*t**2)
    ctx.save()
    ctx.translate(origin.x, origin.y)
    const tunnel = ctx.createRadialGradient(0,0,r,0,0,r+radius*.45)
    tunnel.addColorStop(0,'#7854b8')
    tunnel.addColorStop(.32,'#27194b')
    tunnel.addColorStop(1,'#090717')
    ctx.fillStyle = tunnel
    ctx.fillRect(-w, -h, w * 2, h * 2)
    for (const { a, z } of stars) {
      const d = ((z + t * (.36 + .58*t)) % 1) ** 3
      const length = d * radius * (1.03 + t*.34)
      ctx.lineWidth = .5 + d*1.5
      ctx.strokeStyle = 'rgba(196,170,255,' + Math.min(1, d * 2) + ')'
      ctx.beginPath()
      ctx.moveTo(Math.cos(a) * d * radius, Math.sin(a) * d * radius)
      ctx.lineTo(Math.cos(a) * length, Math.sin(a) * length)
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.arc(0, 0, r, 0, tau)
    ctx.shadowBlur = 26
    ctx.shadowColor = '#9873ff'
    ctx.strokeStyle = '#dccaff'
    ctx.lineWidth = 1 + Math.sin(t*Math.PI)*3
    ctx.stroke()
    ctx.shadowBlur = 0
    ctx.clip()
    const zoom = 1 + .48 * (1-t)**2
    ctx.scale(zoom, zoom)
    ctx.drawImage(photo, -origin.x, -origin.y)
    ctx.restore()
  }
}

function playBurn(ctx: Context, source: ImageData, origin: Point, duration: number) {
  const worker = new Worker(new URL('./burn.worker.ts', import.meta.url), { type: 'module' })
  let frame = 0
  let start = 0
  const stop = () => {
    worker.terminate()
    cancelAnimationFrame(frame)
    ctx.clearRect(0, 0, source.width, source.height)
  }
  worker.onerror = stop
  worker.onmessage = ({ data }: MessageEvent<ImageBitmap>) => {
    start ||= performance.now()
    ctx.clearRect(0, 0, data.width, data.height)
    ctx.drawImage(data, 0, 0)
    data.close()
    frame = requestAnimationFrame(now => {
      const progress = Math.max(0, (now - start) / duration)
      if (progress >= 1 || document.hidden) stop()
      else worker.postMessage(progress)
    })
  }
  worker.postMessage({ source, origin }, [source.data.buffer])
  return stop
}

export function playMaterial(canvas: HTMLCanvasElement, image: HTMLImageElement, effect: Material, x: number, y: number, duration: number, card: boolean) {
  const ctx = canvas.getContext('2d')
  if (!ctx || !image.naturalWidth || !canvas.clientWidth || !canvas.clientHeight) return
  const photo = document.createElement('canvas')
  const aspect = canvas.clientHeight / canvas.clientWidth
  // Only the transient overlay needs a pixel buffer. Keep the photograph sharp
  // underneath and cap CPU pixel loops separately on narrow touch screens.
  const phone = window.matchMedia('(max-width: 767px) and (pointer: coarse)').matches
  const readsPixels = effect === 'Pond ripple' || effect === 'Paper burn'
  const limit = card ? 440 : phone ? (readsPixels ? 520 : 760)
    : effect === 'Pond ripple' ? 700 : effect === 'Paper burn' ? 800 : 1200
  const w = photo.width = canvas.width = Math.round(Math.min(limit, limit / Math.sqrt(2 * aspect), canvas.clientWidth * devicePixelRatio))
  const h = photo.height = canvas.height = Math.round(w * aspect)
  const scale = Math.max(w / image.naturalWidth, h / image.naturalHeight)
  const sw = image.naturalWidth * scale, sh = image.naturalHeight * scale
  const brush = photo.getContext('2d', { willReadFrequently: readsPixels })!
  brush.drawImage(image, (w - sw) / 2, (h - sh) / 2, sw, sh)
  const origin = { x: w * x, y: h * y }
  if (effect === 'Paper burn' && typeof Worker !== 'undefined' && typeof OffscreenCanvas !== 'undefined') {
    try {
      return playBurn(ctx, brush.getImageData(0, 0, w, h), origin, duration)
    } catch {
      // Restricted browser contexts may block worker creation.
    }
  }
  const render = effect === 'Pond ripple' ? ripple(ctx, photo, origin)
    : effect === 'Silk wave' ? silk(ctx, photo, origin)
    : effect === 'Glass shatter' ? glass(ctx, photo, origin)
    : effect === 'Portal zoom' ? portal(ctx, photo, origin)
    : effect === 'Paper burn' ? paperBurn(ctx, brush.getImageData(0, 0, w, h), origin)
    : dissolve(ctx, photo, origin)
  const start = performance.now()
  let frame = 0
  let last = -Infinity
  const stop = () => {
    cancelAnimationFrame(frame)
    ctx.clearRect(0, 0, w, h)
  }
  function draw() {
    const now = performance.now()
    const progress = clamp((now - start) / duration)
    if (progress >= 1 || !ctx || document.hidden) return stop()
    if (!card || now - last >= 31) {
      last = now
      if (!readsPixels) ctx.clearRect(0, 0, w, h)
      render(progress)
    }
    frame = requestAnimationFrame(draw)
  }
  draw()
  return stop
}

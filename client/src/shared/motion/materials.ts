// Each animation paints only while playing, over the real responsive image.
import type { Material } from './coverEffects'
import { paperBurn } from './paperBurn'

type Context = CanvasRenderingContext2D
type Point = { x: number; y: number }
const tau = Math.PI * 2
const clamp = (n: number) => Math.min(1, Math.max(0, n))

function glass(ctx: Context, photo: HTMLCanvasElement, origin: Point) {
  const { width: w, height: h } = photo
  const fragments: { path: Path2D; x: number; y: number; speed: number; spin: number }[] = []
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
        fragments.push({ path, x, y, speed: 0.45 + Math.random(), spin: (Math.random() - 0.5) * 5 })
      }
    })
    inner = outer
  }

  return (t: number) => {
    const p = clamp((t - 0.1) / 0.9)
    ctx.fillStyle = 'rgba(8,5,22,' + (0.82 * (1 - p) ** 2) + ')'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#e0e7ff'
    for (const { x, y, speed, spin, path } of fragments) {
      ctx.save()
      ctx.translate(x + (x - origin.x) * p * speed, y + (y - origin.y) * p * speed + h * (1.7 * p * p - 0.32 * p * speed))
      ctx.rotate(spin * p)
      ctx.scale(Math.cos(p * speed * 4), 1)
      ctx.translate(-x, -y)
      ctx.globalAlpha = clamp((1 - p) * 3)
      ctx.clip(path)
      ctx.drawImage(photo, 0, 0)
      ctx.fillStyle = 'rgba(195,207,255,' + (Math.abs(Math.sin(p * spin * 4)) * 0.23) + ')'
      ctx.fillRect(0, 0, w, h)
      ctx.lineWidth = 2 * clamp(t * 9)
      ctx.stroke(path)
      ctx.restore()
    }
  }
}

// Bend strips of the photo under a moving highlight.
function silk(ctx: Context, photo: HTMLCanvasElement, origin: Point) {
  const { width: w, height: h } = photo
  const direction = origin.x < w / 2 ? -1 : 1
  return (t: number) => {
    const fold = w * (.5 + direction * (t - .5) * 1.7)
    const strength = Math.sin(Math.PI * t)
    const strip = Math.max(2, Math.ceil(w / 160))
    for (let x = 0; x < w; x += strip) {
      const d = (x - fold) / (.16 * w)
      const wave = strength * Math.exp(-d * d)
      const inset = h * .065 * wave
      ctx.drawImage(photo, x, inset, strip, h - 2 * inset, x, 0, strip, h)
      ctx.fillStyle = d < 0 ? '#26104a' : '#efe6ff'
      ctx.globalAlpha = Math.abs(d) * wave * .65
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
  const radius = Math.hypot(w, h)
  const distances = new Float32Array(w * h)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) distances[y * w + x] = Math.hypot(x - origin.x, y - origin.y)
  }
  // Compute refraction once per radial distance instead of once per pixel.
  const shift = new Float32Array(Math.ceil(radius) + 1)
  const light = new Float32Array(shift.length)
  return (t: number) => {
    for (let d = 0; d < shift.length; d++) {
      const a = (d - radius * t * 0.94) / size
      const envelope = Math.exp(-a * a * 20) * (1 - t) ** 2
      shift[d] = Math.sin(a * 53) * size * 0.037 * envelope / Math.max(1, d)
      light[d] = Math.cos(a * 53) * 48 * envelope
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
    const r = t * radius * 1.22
    // Overlapping pools leave an irregular, soft ink edge and small satellite drops.
    ink.shadowColor = '#000'
    ink.shadowBlur = 4
    ink.beginPath()
    ink.arc(origin.x, origin.y, r, 0, tau)
    ink.fill()
    for (const drop of drops) {
      const age = (r - drop.r) / h
      if (age < -0.24 || age > 0.16) continue
      const x = origin.x + Math.cos(drop.a) * drop.r
      const y = origin.y + Math.sin(drop.a) * drop.r
      ink.beginPath()
      ink.arc(x, y, drop.size * clamp(1 + age * 4.2) ** 2, 0, tau)
      ink.fill()
    }
    ctx.drawImage(mask, 0, 0)
  }
}

function portal(ctx: Context, photo: HTMLCanvasElement, origin: Point) {
  const { width: w, height: h } = photo
  const stars = Array.from({ length: 210 }, () => ({ a: Math.random() * tau, z: Math.random() }))
  return (t: number) => {
    const radius = Math.hypot(w, h)
    const r = radius * t ** 2.5
    ctx.save()
    ctx.translate(origin.x, origin.y)
    ctx.fillStyle = '#0c0820'
    ctx.fillRect(-w, -h, w * 2, h * 2)
    for (const { a, z } of stars) {
      const d = ((z + t * 0.85) % 1) ** 3
      ctx.strokeStyle = 'rgba(196,170,255,' + Math.min(1, d * 2) + ')'
      ctx.beginPath()
      ctx.moveTo(Math.cos(a) * d * w, Math.sin(a) * d * w)
      ctx.lineTo(Math.cos(a) * d * w * 1.2, Math.sin(a) * d * w * 1.2)
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.arc(0, 0, r, 0, tau)
    ctx.shadowBlur = 26
    ctx.shadowColor = '#9873ff'
    ctx.strokeStyle = '#dccaff'
    ctx.lineWidth = 5
    ctx.stroke()
    ctx.clip()
    ctx.scale(1 + (1 - t) ** 2, 1 + (1 - t) ** 2)
    ctx.drawImage(photo, -origin.x, -origin.y)
    ctx.restore()
  }
}

export function playMaterial(canvas: HTMLCanvasElement, image: HTMLImageElement, effect: Material, x: number, y: number, duration = 1550) {
  const ctx = canvas.getContext('2d')
  if (!ctx || !image.naturalWidth || !canvas.clientWidth || !canvas.clientHeight) return
  const photo = document.createElement('canvas')
  const aspect = canvas.clientHeight / canvas.clientWidth
  const limit = effect === 'Pond ripple' ? 700 : effect === 'Paper burn' ? 800 : 1200
  const w = photo.width = canvas.width = Math.round(Math.min(limit, limit / Math.sqrt(2 * aspect), canvas.clientWidth * devicePixelRatio))
  const h = photo.height = canvas.height = Math.round(w * aspect)
  const scale = Math.max(w / image.naturalWidth, h / image.naturalHeight)
  const sw = image.naturalWidth * scale, sh = image.naturalHeight * scale
  photo.getContext('2d')!.drawImage(image, (w - sw) / 2, (h - sh) / 2, sw, sh)
  const origin = { x: w * x, y: h * y }
  const render = effect === 'Pond ripple' ? ripple(ctx, photo, origin)
    : effect === 'Silk wave' ? silk(ctx, photo, origin)
    : effect === 'Glass shatter' ? glass(ctx, photo, origin)
    : effect === 'Portal zoom' ? portal(ctx, photo, origin)
    : effect === 'Paper burn' ? paperBurn(ctx, photo, origin)
    : dissolve(ctx, photo, origin)
  if (effect === 'Paper burn') duration *= 1.42
  const start = performance.now()
  let frame = 0
  const stop = () => {
    cancelAnimationFrame(frame)
    ctx.clearRect(0, 0, w, h)
  }
  function draw() {
    const progress = clamp((performance.now() - start) / duration)
    if (progress >= 1 || !ctx || document.hidden) return stop()
    ctx.clearRect(0, 0, w, h)
    render(progress)
    frame = requestAnimationFrame(draw)
  }
  draw()
  return stop
}

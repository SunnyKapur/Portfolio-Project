import { useEffect, useRef } from 'react'
import { useMediaQuery } from '@/shared/lib/hooks/useMediaQuery'

type Pen = CanvasRenderingContext2D

function line(pen: Pen, ...points: number[]) {
  pen.beginPath()
  pen.moveTo(points[0], points[1])
  for (let n = 2; n < points.length; n += 2) pen.lineTo(points[n], points[n + 1])
  pen.stroke()
}

function person(pen: Pen, phase: number, still: boolean) {
  const sway = still ? 0 : Math.cos(phase)
  const hip = still ? -74 : -70 - 3 * Math.cos(phase * 2)
  pen.lineCap = 'round'
  pen.lineJoin = 'round'
  for (const side of [-1, 1]) {
    const stride = sway * side
    const foot = still ? 12 * side : stride * 32
    const lift = still ? 0 : Math.max(0, Math.sin(phase) * side) * 19
    const knee = still ? side * 8 : foot * 0.48 + lift * 0.92 + 4
    pen.lineWidth = 11
    line(pen, side * 6, hip, knee, hip / 2 - lift * 0.66, foot, -6 - lift)
    pen.lineWidth = 6
    line(pen, foot - 2, -3 - lift, foot + (still ? 8 * side : 10), -3 - lift)
    const arm = still ? side * 20 : -26 * stride
    pen.lineWidth = 8
    line(pen, side * 12, hip - 43, arm * 0.6 + (still ? side * 8 : -6), hip - 19, arm, hip + 3)
  }
  pen.lineWidth = 28
  line(pen, 0, hip - 5, still ? 0 : 3, hip - 41)
  pen.lineWidth = 8
  line(pen, 1, hip - 43, 2, hip - 59)
  pen.beginPath()
  pen.ellipse(still ? 0 : 5, hip - 68, 11, 13, 0, 0, Math.PI * 2)
  pen.fill()
  if (still) {
    pen.strokeStyle = '#211637'
    pen.lineWidth = 2
    line(pen, -7, hip - 52, 0, hip - 38, 7, hip - 52)
    line(pen, -8, hip - 69, 8, hip - 69)
    pen.strokeRect(-8, hip - 70, 6, 5)
    pen.strokeRect(2, hip - 70, 6, 5)
  }
}

export function Crowd() {
  const ref = useRef<HTMLCanvasElement>(null)
  const quiet = useMediaQuery('(prefers-reduced-motion: reduce)')
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const pen = canvas.getContext('2d')
    if (!pen) return
    let frame = 0, time = 0, last = 0, visible = false
    let speed = 1, target = 1
    function draw(now: number) {
      if (!canvas || !pen) return
      if (visible && !quiet) frame = requestAnimationFrame(draw)
      if (now && now - last < 32) return
      speed += (target - speed) * 0.14
      if (now) time += Math.min(0.06, (now - last) / 1000) * speed
      last = now
      const w = canvas.clientWidth, h = canvas.clientHeight
      const scale = Math.min(2, window.devicePixelRatio)
      if (canvas.width !== Math.round(w * scale) || canvas.height !== Math.round(h * scale)) {
        canvas.width = Math.round(w * scale)
        canvas.height = Math.round(h * scale)
      }
      pen.setTransform(scale, 0, 0, scale, 0, 0)
      pen.clearRect(0, 0, w, h)
      const styles = getComputedStyle(canvas)
      const ink = styles.color
      const count = Math.ceil(w / 105)
      for (let lane = 0; lane < 4; lane++) {
        const direction = lane % 2 ? -1 : 1
        const size = h / 380 * (0.6 + lane * 0.27)
        for (let n = 0; n < count; n++) {
          const start = (n + lane * 0.43 + 0.12 * Math.sin(n * 250)) / count
          const distance = time * size * (95 + 10 * lane)
          const x = ((start * (w + 160) + distance) % (w + 160) - 80 - w / 2) * direction
          pen.save()
          pen.translate(x + w / 2, h * (0.42 + lane * 0.155))
          pen.scale(direction * size, size)
          pen.globalAlpha = Math.min(1, Math.abs(x) / 145) * (0.1 + lane * 0.14)
          pen.fillStyle = pen.strokeStyle = ink
          person(pen, n * 1.4 + distance / (size * 21), false)
          pen.restore()
        }
      }
      pen.save()
      pen.translate(w / 2, h * 0.81)
      pen.scale(h / 290, h / 290)
      pen.strokeStyle = pen.fillStyle = styles.getPropertyValue('--focus')
      person(pen, 0, true)
      pen.restore()
    }
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (visible) draw(0)
    })
    intersection.observe(canvas)
    const resize = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      if (visible) draw(0)
    })
    resize.observe(canvas)
    const slow = () => { target = 0.24 }
    const resume = () => { target = 1 }
    canvas.addEventListener('pointerenter', slow)
    canvas.addEventListener('pointerleave', resume)
    return () => {
      intersection.disconnect()
      resize.disconnect()
      cancelAnimationFrame(frame)
      canvas.removeEventListener('pointerenter', slow)
      canvas.removeEventListener('pointerleave', resume)
    }
  }, [quiet])
  return <canvas ref={ref} role="img" aria-label="A developer standing still while people walk past" />
}

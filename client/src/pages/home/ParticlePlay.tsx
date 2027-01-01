import { useCallback, useEffect, useRef, useState } from 'react'
import { useMediaQuery } from '@/shared/lib/hooks/useMediaQuery'
import { useNearViewport } from '@/shared/lib/hooks/useNearViewport'

const tau = Math.PI * 2
const shapes = ['Knot', 'Galaxy', 'Globe']
const colors = ['#f0eeff', '#69dfff', '#f7abeb', '#b7a2ff']

// Cache a soft halo for the closest stars instead of blurring the entire canvas.
function starlight() {
  const sprite = document.createElement('canvas')
  sprite.width = sprite.height = 48
  const brush = sprite.getContext('2d')!
  const glow = brush.createRadialGradient(24, 24, 0, 24, 24, 24)
  glow.addColorStop(0, '#fffaff')
  glow.addColorStop(.13, '#b6daffaf')
  glow.addColorStop(.42, '#966fff42')
  glow.addColorStop(1, '#644fff00')
  brush.fillStyle = glow
  brush.fillRect(0, 0, 48, 48)
  return sprite
}

function shapeAtScrollPosition(canvas: HTMLCanvasElement) {
  const box = canvas.getBoundingClientRect()
  const progress = (window.innerHeight - box.top) / (window.innerHeight + box.height)
  return progress < .36 ? 0 : progress < .62 ? 1 : 2
}

// Stable point identities let the same stars travel between shapes.
function points(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const u = (i + .5) / count
    const t = tau * u
    const a = i * 2.399963
    const r = .13 * Math.sqrt((i * .618033) % 1)
    const y = 2 * u - 1
    const ring = Math.sqrt(1 - y * y)
    const arm = 6 * u + (i % 3) * tau / 3 + .32 * Math.sin(a * 17)
    const width = .53 + .24 * Math.cos(t * 3) + r * Math.cos(a)
    return [
      [width * Math.cos(2*t), width * Math.sin(2*t), .35 * Math.sin(t*3) + r * Math.sin(a)],
      [u * Math.cos(arm), u * Math.sin(arm) * .58 + .05 * Math.cos(a), u * Math.sin(arm) * .76],
      [.78 * ring * Math.cos(a), .78 * y, .78 * ring * Math.sin(a)],
    ]
  })
}

export function ParticlePlay() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const nearby = useNearViewport(canvas)
  const [active, setActive] = useState(0)
  const selected = useRef(0)
  const scrollShape = useRef(-1)
  const redraw = useRef<(() => void) | null>(null)

  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const pointer = useRef({ x: -2, y: -2 })
  const choose = useCallback((index: number) => {
    if (selected.current === index) return
    selected.current = index
    setActive(index)
    redraw.current?.()
  }, [])

  useEffect(() => {
    if (!nearby) return
    const el = canvas.current
    const ctx = el?.getContext('2d')
    if (!el || !ctx) return
    const cloud = points(el.clientWidth < 500 ? 1550 : 3000)
    const current = cloud.map(p => [...p[selected.current]])
    const motion = cloud.map((_, i) => ({
      velocity: [0, 0, 0], frequency: 5.4 + (i * .618033 % 1) * 4,
      pushX: 0, pushY: 0, x: 0, y: 0,
    }))
    const halo = starlight()
    // Group stars into a few brightness and colour buckets for batched painting.
    const batches = Array.from({ length: colors.length * 8 }, () => [] as number[])
    const trails: number[] = []
    const halos: number[] = []
    let frame = 0, last = 0, time = 0, visible = false, galaxy = 0
    function draw(now: number) {
      if (!el || !ctx || !visible) return
      if (!reduced) frame = requestAnimationFrame(draw)
      if (now && now - last < 15) return
      const dt = last && now ? Math.min(.05, (now-last)/1000) : 0
      last = now
      time += Math.max(0,dt)
      const size = el.width
      const mouse = pointer.current
      const follow = 1 - Math.exp(-dt * 9)
      galaxy += ((selected.current === 1 ? 1 : 0) - galaxy) * (reduced ? 1 : 1 - Math.exp(-dt * 4))
      const angle = reduced ? .2 : time*.19
      const c = Math.cos(angle), s = Math.sin(angle)
      const spin = reduced ? 0 : .38 * Math.sin(time*.42)
      const cos = Math.cos(spin), sin = Math.sin(spin)
      ctx.clearRect(0,0,size,size)
      ctx.globalCompositeOperation = 'lighter'
      ctx.strokeStyle = '#bcbbff'
      ctx.lineWidth = size * .0016
      for (const batch of batches) batch.length = 0
      trails.length = halos.length = 0
      current.forEach((p,i) => {
        const goal = cloud[i][selected.current]
        const star = motion[i]
        // A damped spring retains each star's momentum through interrupted morphs.
        for (let k=0;k<3;k++) {
          if (reduced) { p[k] = goal[k]; continue }
          const f = star.frequency
          star.velocity[k] += ((goal[k]-p[k])*f*f - 1.62*f*star.velocity[k])*dt
          p[k] += star.velocity[k]*dt
        }
        // Orbit the galaxy in its own plane so its arms never turn edge-on.
        const planeY = p[2] / .76
        const orbitX = p[0]*c - planeY*s
        const orbitY = p[0]*s + planeY*c
        const z = (p[2]*c - p[0]*s)*(1-galaxy) + orbitY*.76*galaxy
        const scale = (.43 - .032*galaxy) / (1 - .21*z)
        const px = ((p[0]*c + p[2]*s)*(1-galaxy) + orbitX*galaxy)*scale
        const py = (p[1] + (orbitY-planeY)*.58*galaxy)*scale
        const x = px*cos - py*sin
        const y = py*cos + px*sin
        const dx = x-mouse.x, dy = y-mouse.y
        const force = reduced || mouse.x === -2 ? 0 : 2.6 / (1 + (dx*dx+dy*dy)*115) ** 2
        star.pushX += ((dx - .5*dy)*force - star.pushX)*follow
        star.pushY += ((dy + .5*dx)*force - star.pushY)*follow
        const sx = size*(.5 + x + star.pushX)
        const sy = size*(.5 + y + star.pushY)
        const depth = Math.min(1, Math.max(0, .5 + .55*z))
        const bright = i%17===0
        const radius = size*(.0009 + .0023*depth + (bright ? .0013 : 0))
        const light = (.27 + .63*depth) * (.89 + .11*Math.sin(i + time*star.frequency*.36))
        // Short exposures only during fast travel. Never bridge a resize or a pause.
        if (dt && !reduced && Math.abs(sx-star.x)+Math.abs(sy-star.y) > 3*radius) {
          trails.push(star.x, star.y, sx, sy)
        }
        star.x = sx
        star.y = sy
        if (bright) halos.push(sx, sy, radius*6, light)
        const color = bright ? 0 : i%5===0 ? 1 : i%3===0 ? 2 : 3
        batches[color * 8 + Math.floor(light * 8)].push(sx, sy, radius)
      })
      if (trails.length) {
        ctx.globalAlpha = .21
        ctx.beginPath()
        for (let i=0; i<trails.length; i+=4) {
          ctx.moveTo(trails[i], trails[i+1])
          ctx.lineTo(trails[i+2], trails[i+3])
        }
        ctx.stroke()
      }
      for (let i=0; i<halos.length; i+=4) {
        const r = halos[i+2]
        ctx.globalAlpha = halos[i+3]
        ctx.drawImage(halo, halos[i]-r, halos[i+1]-r, r*2, r*2)
      }
      batches.forEach((batch, index) => {
        if (!batch.length) return
        ctx.fillStyle = colors[Math.floor(index/8)]
        ctx.globalAlpha = (index%8 + .5)/8
        ctx.beginPath()
        for (let i=0; i<batch.length; i+=3) {
          const x = batch[i], y = batch[i+1], r = batch[i+2]
          ctx.moveTo(x+r,y)
          ctx.arc(x,y,r,0,tau)
        }
        ctx.fill()
      })
    }
    function refresh() {
      cancelAnimationFrame(frame)
      const pixels = Math.min(1000,Math.round(el!.clientWidth*Math.min(devicePixelRatio, 1.5)))
      if (el!.width !== pixels || el!.height !== pixels) el!.width = el!.height = pixels
      draw(0)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !reduced) {
        morph()
        window.addEventListener('scroll', morph, { passive: true })
      } else {
        window.removeEventListener('scroll', morph)
      }
      refresh()
    })
    observer.observe(el)
    const resize = new ResizeObserver(refresh)
    resize.observe(el)
    redraw.current = reduced ? refresh : null
    // Keep a manual choice until scrolling crosses the next shape boundary.
    function morph() {
      if (!el || reduced) return
      const next = shapeAtScrollPosition(el)
      if (next === scrollShape.current) return
      scrollShape.current = next
      choose(next)
    }
    return () => {
      redraw.current = null
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      window.removeEventListener('scroll', morph)
    }
  }, [choose, nearby, reduced])

  function selectShape(index: number) {
    // A queued intersection callback can run after a click that brought the canvas into view.
    if (canvas.current) scrollShape.current = shapeAtScrollPosition(canvas.current)
    choose(index)
  }

  return <section id="particles" className="particle-play" data-theme="dark">
    <div>
      <p className="scene-label">Interactive playground</p>
      <h2>Shape the <em>stars.</em></h2>
      <p>{reduced ? 'Choose a shape to see it drawn in stars.' : 'Scroll or choose a shape. Move through the stars to scatter them.'}</p>
      <div className="star-options" role="group" aria-label="Star shape">
        {shapes.map((shape, index) => (
          <button key={shape} type="button" aria-pressed={active === index} onClick={() => selectShape(index)}>
            {shape}
          </button>
        ))}
      </div>
    </div>
    <div className="star-sculpture" aria-hidden
      onPointerMove={e=>{
        const box=e.currentTarget.getBoundingClientRect()
        pointer.current.x=(e.clientX-box.left)/box.width-.5
        pointer.current.y=(e.clientY-box.top)/box.height-.5
      }} onPointerLeave={()=>{pointer.current.x=-2}} onPointerCancel={()=>{pointer.current.x=-2}}>
      <canvas ref={canvas} aria-hidden />
    </div>
  </section>
}

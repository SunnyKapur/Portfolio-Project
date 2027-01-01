import { useCallback, useEffect, useRef, useState } from 'react'
import { useMediaQuery } from '@/shared/lib/hooks/useMediaQuery'

const tau = Math.PI * 2
const shapes = ['Knot', 'Galaxy', 'Globe']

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
  const [active, setActive] = useState(0)
  const selected = useRef(0)
  const scrollShape = useRef(-1)
  const redraw = useRef<(() => void) | null>(null)

  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const pointer = useRef({ x: -2, y: -2, burst: 0 })
  const choose = useCallback((index: number) => {
    if (selected.current === index) return
    selected.current = index
    setActive(index)
    pointer.current.burst = .24
    redraw.current?.()
  }, [])

  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext('2d')
    if (!el || !ctx) return
    const cloud = points(el.clientWidth < 500 ? 1550 : 3000)
    const current = cloud.map(p => [...p[selected.current]])
    let frame = 0, last = 0, time = 0, visible = false, galaxy = 0
    function draw(now: number) {
      if (!el || !ctx || !visible) return
      if (!reduced) frame = requestAnimationFrame(draw)
      if (now && now - last < 22) return
      const dt = Math.min(.05, (now-last)/1000)
      last = now
      time += Math.max(0,dt)
      const size = el.width
      const mouse = pointer.current
      mouse.burst *= .9
      galaxy += ((selected.current === 1 ? 1 : 0) - galaxy) * (reduced ? 1 : .09)
      const angle = reduced ? .2 : time*.24
      const c = Math.cos(angle), s = Math.sin(angle)
      const spin = reduced ? 0 : .38 * Math.sin(time*.42)
      const cos = Math.cos(spin), sin = Math.sin(spin)
      ctx.clearRect(0,0,size,size)
      ctx.globalCompositeOperation = 'lighter'
      current.forEach((p,i) => {
        const goal = cloud[i][selected.current]
        for (let k=0;k<3;k++) p[k] += (goal[k]-p[k]) * (reduced ? 1 : .095)
        // Orbit the galaxy in its own plane so its arms never turn edge-on.
        const z = (p[2]*c - p[0]*s)*(1-galaxy) + p[2]*galaxy
        const scale = .43 / (1 - .21*z)
        const px = (p[0]*c + (p[2]*(1-galaxy) - p[1]*galaxy/.58)*s)*scale
        const py = (p[1]*(1-galaxy) + (p[0]*s*.58 + p[1]*c)*galaxy)*scale
        const x = px*cos - py*sin
        const y = py*cos + px*sin
        const dx = x-mouse.x, dy = y-mouse.y
        const force = reduced ? 0 : Math.max(0,1 - (dx*dx+dy*dy)*50)*1.85
        const burst = reduced ? 1 : 1 + mouse.burst * (1 + i%8/5)
        ctx.globalAlpha = .58 + z*.38
        ctx.fillStyle = i%5===0 ? '#63deff' : i%3===0 ? '#ff9cf7' : '#ac91ff'
        ctx.beginPath()
        ctx.arc(size*(.5 + x*burst + dx*force),size*(.5 + y*burst + dy*force),size*(.0023 + .0014*z + (i%19===0 ? .0019 : 0)),0,tau)
        ctx.fill()
      })
    }
    function refresh() {
      cancelAnimationFrame(frame)
      el!.width = el!.height = Math.min(1200,Math.round(el!.clientWidth*devicePixelRatio))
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
  }, [choose, reduced])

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
      }} onPointerLeave={()=>{pointer.current.x=-2}}>
      <canvas ref={canvas} aria-hidden />
    </div>
  </section>
}

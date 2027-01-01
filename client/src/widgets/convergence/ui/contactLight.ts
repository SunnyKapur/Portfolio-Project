// Draw in a fixed 500 × 300 space. Only the electrode positions are in CSS pixels.
export function createContactLight(canvas: HTMLCanvasElement, stage: HTMLElement, still: boolean) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  let gap = 0, charge = 0, scale = 1
  let frame = 0, last = 0, time = 0, pulse = 1
  let visible = false, armed = true
  let targetX = 0, targetY = 0, x = 0, y = 0

  // Reuse the same falloff for the violet and blue light reflected on each hand.
  const glow = (color: string) => {
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
    gradient.addColorStop(0, color)
    gradient.addColorStop(.24, color + '82')
    gradient.addColorStop(1, color + '00')
    return gradient
  }
  const violet = glow('#a344ff'), blue = glow('#379bff'), white = glow('#fff8ff')
  const light = (px: number, py: number, w: number, h: number, color: CanvasGradient, alpha: number) => {
    ctx.save()
    ctx.translate(px, py)
    ctx.scale(w, h)
    ctx.globalAlpha = alpha
    ctx.fillStyle = color
    ctx.fillRect(-1, -1, 2, 2)
    ctx.restore()
  }

  const paint = () => {
    ctx.clearRect(-250, -150, 500, 300)
    const tip = (gap / 2 + 3) / scale
    const flash = (1 - pulse) ** 3
    const breath = .86 + .14 * Math.sin(time * 3.2)
    const coreY = y - 3 + 2 * Math.sin(time * 2.5)
    const coreX = x + 1.5 * Math.sin(time * 3.6)
    const intensity = .38 * breath + .32 * flash
    light(-tip - 12, 4, 84, 44, violet, intensity)
    light(tip + 12, 3, 84, 44, blue, intensity)
    light(coreX, coreY, 108, 98, violet, .26 * charge)

    // Both ends stay attached as the centre bends. Smooth noise avoids frame-to-frame flicker.
    for (const side of [-1, 1]) {
      const tint = side < 0 ? '#ee9aff' : '#75daff'
      for (let branch = 2; branch >= 0; branch--) {
        const phase = time * (5 + branch) + side * 1.9 + branch * 3
        const bow = branch ? (branch === 1 ? -1 : 1) * (12 + 8 * Math.sin(phase * .46)) : 0
        ctx.beginPath()
        ctx.moveTo(tip * side, 0)
        for (let i = 1; i <= 20; i++) {
          const u = i / 20
          const envelope = Math.sin(Math.PI * u)
          const kink = 1.7 * Math.sin(i * 1.71 + phase * 2) + 1.1 * Math.cos(i * 3 - phase)
          const px = tip * side * (1-u) + coreX * u + envelope * (kink + side * Math.abs(bow) * .29)
          const py = coreY * u + envelope * (bow + kink + 2.8 * Math.cos(phase + u * 8))
          ctx.lineTo(px, py)
          if (branch && i === 9) {
            ctx.lineTo(px - side * 4, py + bow * .35)
            ctx.lineTo(px - side * 10, py + bow * .5)
            ctx.moveTo(px, py)
          }
        }
        ctx.strokeStyle = tint
        ctx.lineWidth = branch ? .85 : 4
        ctx.globalAlpha = branch ? .28 + .15 * Math.sin(phase) : .25
        ctx.stroke()
        if (!branch) {
          ctx.strokeStyle = '#f8fbff'
          ctx.lineWidth = 1.35
          ctx.globalAlpha = .96
          ctx.stroke()
        }
      }
    }

    // The first contact throws fast sparks, then slower motes drift up from the arc.
    if (!still) {
      for (let i = 0; i < 78; i++) {
        const fast = i >= 46
        const age = fast ? pulse : (time * (.28 + i % 7 * .045) + i * .618) % 1
        if (age >= 1) continue
        const angle = i * 2.39996
        const travel = (1 - (1-age) ** 2) * (fast ? 55 + i % 11 * 8 : 18 + i % 9 * 6)
        const dx = Math.cos(angle), dy = Math.sin(angle)
        const px = coreX*(1-age) + dx*travel + (fast ? 0 : Math.sin(time*2+i)*age*11)
        const py = coreY*(1-age) + dy*travel + (fast ? 23 : -52)*age*age
        ctx.globalAlpha = fast ? (1-age)**2 : Math.sin(age*Math.PI)*.8
        ctx.strokeStyle = i%3 === 0 ? '#fdaffe' : '#cdeaff'
        ctx.lineWidth = .7 + (i%5)*.22
        const tail = fast ? 14*(1-age)**2 : 1.2
        ctx.beginPath()
        ctx.moveTo(px, py)
        ctx.lineTo(px - tail*dx, py - tail*dy)
        ctx.stroke()
      }
    }
    light(coreX, coreY, 165 + flash*66, 3, blue, .52*charge)
    light(coreX, coreY, 68 + flash*90, 2, white, .76*charge)
    light(coreX, coreY, 22 + flash*40, 22 + flash*40, blue, .68*breath)
    light(coreX, coreY, 10 + flash*12, 10 + flash*12, white, 1)
  }

  const draw = (now: number) => {
    frame = requestAnimationFrame(draw)
    // Keep fast motion during ignition and interaction, then ease the idle workload.
    const active = pulse < 1 || Math.abs(x-targetX) + Math.abs(y-targetY) > .2
    if (last && now - last < (active ? 15 : 31)) return
    const dt = last ? Math.min(.05, (now-last)/1000) : 0
    last = now
    time += dt
    pulse = Math.min(1, pulse + dt * 1.25)
    const follow = 1 - Math.exp(-dt * 12)
    x += (targetX-x)*follow
    y += (targetY-y)*follow
    paint()
  }
  const sync = () => {
    if (!scale) return
    if (still) return paint()
    if (visible && charge > 0 && !document.hidden) {
      if (!frame) frame = requestAnimationFrame(draw)
    } else {
      cancelAnimationFrame(frame)
      frame = last = 0
    }
  }
  const resize = new ResizeObserver(() => {
    scale = canvas.clientWidth / 500
    if (!scale) return
    const ratio = scale * Math.min(1.5, devicePixelRatio)
    canvas.width = Math.round(500 * ratio)
    canvas.height = Math.round(300 * ratio)
    ctx.setTransform(ratio, 0, 0, ratio, canvas.width / 2, canvas.height / 2)
    ctx.globalCompositeOperation = 'lighter'
    ctx.lineCap = 'round'
    sync()
  })
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })
  const reset = () => { targetX = targetY = 0 }
  const steer = (event: PointerEvent) => {
    if (still || !charge || !scale) return
    const rect = canvas.getBoundingClientRect()
    const dx = (event.clientX - rect.left - rect.width/2)/scale
    const dy = (event.clientY - rect.top - rect.height/2)/scale
    const pull = Math.max(0, 1 - Math.hypot(dx,dy)/135)
    if (event.type === 'pointerdown' && pull && pulse > .65) pulse = 0
    if (event.pointerType === 'touch') return
    targetX = dx * pull * .65
    targetY = dy * pull
  }
  resize.observe(canvas)
  observer.observe(canvas)
  stage.addEventListener('pointermove', steer)
  stage.addEventListener('pointerdown', steer)
  stage.addEventListener('pointerleave', reset)
  document.addEventListener('visibilitychange', sync)
  return {
    update(distance: number, strength: number) {
      gap = distance
      charge = strength
      if (charge < .5) armed = true
      if (armed && charge > .94 && !still) {
        armed = false
        pulse = 0
      }
      if (!charge) reset()
      sync()
    },
    dispose() {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      stage.removeEventListener('pointermove', steer)
      stage.removeEventListener('pointerdown', steer)
      stage.removeEventListener('pointerleave', reset)
      document.removeEventListener('visibilitychange', sync)
    },
  }
}

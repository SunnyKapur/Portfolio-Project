// A fixed ignition map keeps the charred edge moving through the same
// paper fibres on every frame. Only the flames and floating ash flicker.
export function paperBurn(ctx: CanvasRenderingContext2D, photo: HTMLCanvasElement, origin: { x: number; y: number }) {
  const { width: w, height: h } = photo
  const pixels = photo.getContext('2d')!.getImageData(0, 0, w, h).data
  const frame = ctx.createImageData(w, h)
  const output = frame.data
  const size = Math.min(w, h)
  const field = new Float32Array(w * h)
  const grain = new Uint8Array(w * h)
  // Layer broad patches of slow-burning paper with fine, ragged tears.
  for (const pitch of [.36, .14, .055, .019, .007]) {
    const cell = Math.max(2, pitch * size)
    const stride = Math.ceil(w / cell) + 1
    const grid = Float32Array.from({ length: stride * (Math.ceil(h / cell) + 1) }, () => Math.random() - .5)
    for (let y = 0; y < h; y++) {
      const row = Math.floor(y / cell)
      const fy = y / cell - row
      for (let x = 0; x < w; x++) {
        const col = Math.floor(x / cell)
        const fx = x / cell - col
        const k = row * stride + col
        const a = grid[k] + fx * (grid[k + 1] - grid[k])
        const b = grid[k + stride] + fx * (grid[k + stride + 1] - grid[k + stride])
        field[y * w + x] += (a + fy * (b - a)) * cell * (pitch > .2 ? .86 : 1.38)
      }
    }
  }

  let end = 0
  for (let y = 0, i = 0; y < h; y++) {
    for (let x = 0; x < w; x++, i++) {
      const dx = x - origin.x, dy = y - origin.y
      const d = Math.sqrt(dx * dx + dy * dy) + dy * .14
      const noise = Math.random()
      grain[i] = noise * 255
      field[i] = d + field[i] * Math.min(1, d / (.21 * size)) + noise * 1.6
      end = Math.max(end, field[i])
      const j = i * 4
      const tone = pixels[j] * .3 + pixels[j + 1] * .59 + pixels[j + 2] * .11 + (noise - .5) * 23
      pixels[j] = tone * .79 + 47
      pixels[j + 1] = tone * .69 + 34
      pixels[j + 2] = tone * .5 + 23
    }
  }

  const motes = Array.from({ length: Math.round(480 * w / size) }, () => {
    const i = Math.floor(Math.random() * field.length)
    return { x: i % w, y: Math.floor(i / w), at: field[i], drift: Math.random() - .5, heat: Math.random() }
  })
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
  glow.addColorStop(0, '#ffef9a')
  glow.addColorStop(.25, '#ff9706bc')
  glow.addColorStop(1, '#ff370000')
  const unit = size / 340
  return (t: number) => {
    const front = end * (.54 * t + .63 * t * t)
    for (let i = 0, j = 0; i < field.length; i++, j += 4) {
      const delta = (field[i] - front) / unit
      if (delta < -16) {
        output[j + 3] = 0
      } else if (delta < 3) {
        const heat = Math.max(0, 1 - Math.abs(delta) / 4)
        output[j] = 255
        output[j + 1] = 54 + heat * 158 + grain[i] * .16
        output[j + 2] = heat ** 3 * 155
        output[j + 3] = delta >= -2 ? 255 : 190 * (1 + delta / 16) ** 2
      } else {
        const fade = Math.min(1, (delta - 3) / 22)
        const ember = Math.max(0, 1 - (delta - 3) / 7)
        output[j] = pixels[j] * fade + (1 - fade) * (24 + ember * ember * 154 + grain[i] * .08)
        output[j + 1] = pixels[j + 1] * fade + (1 - fade) * 12
        output[j + 2] = pixels[j + 2] * fade + (1 - fade) * 7
        output[j + 3] = 255
      }
    }
    ctx.putImageData(frame, 0, 0)
    ctx.save()
    ctx.globalCompositeOperation = 'lighter'
    for (const m of motes) {
      const age = (front - m.at) / (size * .31)
      if (age < -.05 || age > 1) continue
      const rise = Math.max(0, age)
      const sway = Math.sin(m.x / size * 9 + t * 13 + m.drift)
      const x = m.x + unit * rise * (m.drift * 48 + sway * 17)
      const y = m.y - unit * rise * (42 + m.heat * 68) * (.6 + .4 * rise)
      ctx.save()
      ctx.translate(x, y)
      ctx.globalAlpha = (1 - rise) * Math.min(1, (1-t)*9)
      if (age < .15) {
        ctx.save()
        ctx.transform(11 * unit, 0, sway * 5 * unit, unit * (12 + m.heat * 24), 0, -7 * unit)
        ctx.globalAlpha *= (.15 - age) * 2.8
        ctx.fillStyle = glow
        ctx.fillRect(-1, -1, 2, 2)
        ctx.restore()
      }
      ctx.rotate(m.drift + sway * .3)
      ctx.fillStyle = m.heat > .28 ? '#ff8b21' : '#c2b39f99'
      ctx.fillRect(0, 0, unit * (1 + m.heat), unit * (2 + m.heat * 3))
      ctx.restore()
    }
    ctx.restore()
  }
}

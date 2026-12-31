// Orthographic projection. land.json is a run-length encoding of Natural Earth
// land (world-atlas 50m): [latitude index, samples in row, start, end, ...].
import bands from './land.json'

const { PI, sin, cos, acos, hypot } = Math
const rad = PI / 180
const mint = '#48d8a0'
function sphere(lat, lon) {
  const ring = cos(lat * rad)
  return [ring * sin(lon * rad), sin(lat * rad), ring * cos(lon * rad)]
}
const land = []
for (const [i, n, ...runs] of bands) {
  for (let k = 0; k < runs.length; k += 2) {
    for (let j = runs[k]; j < runs[k + 1]; j++) {
      land.push(...sphere(i * 0.72, ((j + (i % 2 ? 0.5 : 0)) * 360) / n - 180))
    }
  }
}
const grid = []
for (let i = -75; i <= 75; i += 15) grid.push(Array.from({ length: 181 }, (_, j) => sphere(i, j * 2)))
for (let i = 0; i < 360; i += 15) grid.push(Array.from({ length: 91 }, (_, j) => sphere(j * 2 - 90, i)))

// Illustrative lanes, not a real-time shipment feed. Raleigh is node zero.
const ports = [
  [35.78, -78.64],
  [32.72, -117.16],
  [61.22, -149.9],
  [21.3, -157.86],
  [51.51, -0.13],
  [48.78, 9.18],
  [26.06, 50.55],
  [11.59, 43.15],
  [35.68, 139.69],
  [13.44, 144.79],
  [-7.31, 72.41],
].map(([lat, lon]) => sphere(lat, lon))
const paths = [
  [0, 4],
  [1, 0],
  [0, 6],
  [2, 0],
  [1, 3],
  [3, 9],
  [4, 7],
  [5, 6],
  [6, 8],
  [8, 2],
  [6, 10],
  [8, 9],
  [10, 9],
  [3, 8],
  [2, 1],
  [7, 10],
].map(([a, b]) => {
  const start = ports[a],
    end = ports[b]
  const d = acos(start.reduce((sum, v, i) => sum + v * end[i], 0))
  return Array.from({ length: 81 }, (_, i) => {
    const t = i / 80,
      h = (1 + 0.158 * d * sin(PI * t)) / sin(d)
    return start.map((v, j) => h * (sin((1 - t) * d) * v + sin(t * d) * end[j]))
  })
})

const tilt = 23 * rad,
  roll = -12 * rad
const ct = cos(tilt),
  st = sin(tilt),
  cr = cos(roll),
  sr = sin(roll)

export function mountGlobe(canvas) {
  const c = canvas.getContext('2d')
  let width,
    radius,
    ocean,
    limb,
    light,
    angle = 57 * rad,
    time = 0
  let frame,
    last,
    dragging = null,
    visible = true,
    paused = true
  const events = new AbortController()
  const on = (target, name, handler) => target.addEventListener(name, handler, { signal: events.signal })
  function circle(x, y, r, fill, stroke, weight = 1) {
    c.beginPath()
    c.arc(x, y, r, 0, 2 * PI)
    if (fill) {
      c.fillStyle = fill
      c.fill()
    }
    if (stroke) {
      c.lineWidth = weight
      c.strokeStyle = stroke
      c.stroke()
    }
  }
  function draw() {
    if (!width) return
    const r = radius,
      ca = cos(angle),
      sa = sin(angle)
    c.clearRect(-width / 2, -width / 2, width, width)
    circle(0, 0, r * 1.22, limb)
    circle(0, 0, r, ocean)
    // Meridian and point layers share a fixed solar terminator.
    c.save()
    c.rotate(roll)
    const project = ([x, y, z]) => {
      const p = z * ca - x * sa
      return [(x * ca + z * sa) * r, (st * p - ct * y) * r, ct * p + st * y]
    }
    c.lineWidth = 0.65
    c.strokeStyle = 'rgba(148,213,240,.2)'
    c.beginPath()
    for (const line of grid) {
      let pen = false
      for (const point of line) {
        const [x, y, z] = project(point)
        if (z >= 0) {
          if (pen) c.lineTo(x, y)
          else c.moveTo(x, y)
        }
        pen = z >= 0
      }
    }
    c.stroke()
    // Batch dots by light level instead of changing paint thousands of times.
    const batches = Array.from({ length: 7 }, () => [])
    for (let i = 0; i < land.length; i += 3) {
      const x = land[i],
        y = land[i + 1],
        z = land[i + 2],
        p = z * ca - x * sa,
        depth = ct * p + st * y
      if (depth <= 0) continue
      const u = x * ca + z * sa,
        v = st * p - ct * y
      const level = Math.max(
        0,
        Math.min(6, Math.floor(3.6 - 2 * u - 3 * v + depth * 0.45 + (i % 11) * 0.09)),
      )
      batches[level].push(u * r, v * r, Math.max(0.48, r * 0.00345) * (0.56 + 0.44 * depth))
    }
    const tones = ['#1a4162', '#21587a', '#286e90', '#338fad', '#4baabf', '#63c8cc', '#8adcd9']
    batches.forEach((pts, k) => {
      c.beginPath()
      c.fillStyle = tones[k]
      for (let j = 0; j < pts.length; j += 3) {
        c.moveTo(pts[j] + pts[j + 2], pts[j + 1])
        c.arc(pts[j], pts[j + 1], pts[j + 2], 0, 2 * PI)
      }
      c.fill()
    })
    circle(0, 0, r, light, 'rgba(138,223,239,.58)', 1)
    paths.forEach((line, i) => {
      const pts = line.map(project),
        phase = (time / (3.8 + (i % 4) * 0.52) + i * 0.381) % 1
      const head = phase * 80
      let pen = false
      c.beginPath()
      for (const [x, y, z] of pts) {
        const front = z >= 0 || hypot(x, y) > r
        if (front) {
          if (pen) c.lineTo(x, y)
          else c.moveTo(x, y)
        }
        pen = front
      }
      c.strokeStyle = i < 4 ? 'rgba(94,248,191,.83)' : 'rgba(104,199,255,.64)'
      c.lineWidth = i < 4 ? 1.35 : 1
      c.stroke()
      const pointAt = (t) => {
        const n = Math.floor(t)
        return pts[n].map((v, k) => v + (pts[n + 1][k] - v) * (t - n))
      }
      const [x, y, z] = pointAt(head)
      if (z < 0 && hypot(x, y) < r) return
      const [sx, sy] = pointAt(Math.max(0, head - 15))
      const trail = c.createLinearGradient(sx, sy, x, y)
      trail.addColorStop(0, 'rgba(72,216,160,0)')
      trail.addColorStop(1, '#e2fff7')
      c.beginPath()
      c.moveTo(x, y)
      for (let j = Math.floor(head); j > head - 15 && j >= 0; j--) {
        const [u, v, w] = pts[j]
        if (w < 0 && hypot(u, v) < r) break
        c.lineTo(u, v)
      }
      c.lineWidth = 2
      c.strokeStyle = trail
      c.stroke()
      c.shadowBlur = 9
      c.shadowColor = mint
      circle(x, y, 2.2, 'white')
      c.shadowBlur = 0
    })
    ports.forEach((point, i) => {
      const [x, y, z] = project(point)
      if (z <= 0) return
      const phase = (time * 0.47 + i * 0.232) % 1
      circle(x, y, 5 + phase * 12, null, `rgba(72,216,160,${0.75 * (1 - phase)})`)
      circle(x, y, i ? 4 : 6, '#07111d', mint, 1.4)
      circle(x, y, i ? 2 : 3, 'white')
    })
    c.restore()
    const [x, y, z] = project(ports[0])
    if (z > 0.06) {
      const u = x * cr - y * sr,
        v = x * sr + y * cr,
        side = u > r * 0.25 ? -1 : 1
      const end = u + side * r * 0.14,
        base = v + r * 0.17
      c.globalAlpha = Math.min(1, (z - 0.06) * 5)
      c.beginPath()
      c.moveTo(u, v + 7)
      c.lineTo(u, base)
      c.lineTo(end, base)
      c.lineWidth = 1
      c.strokeStyle = mint
      c.stroke()
      c.font = `500 ${Math.min(12, Math.max(9, r * 0.042))}px "JetBrains Mono", monospace`
      const label = 'RALEIGH, NC',
        size = c.measureText(label).width + 16
      c.fillStyle = '#081522'
      c.fillRect(side > 0 ? end : end - size, base - 11, size, 22)
      c.textAlign = 'center'
      c.fillStyle = '#a2ffdc'
      c.fillText(label, end + (side * size) / 2, base + 3.5)
      c.globalAlpha = 1
    }
  }
  function resize() {
    width = canvas.clientWidth
    if (!width) return
    const ratio = Math.min(2, devicePixelRatio || 1)
    canvas.width = canvas.height = Math.round(width * ratio)
    c.setTransform(ratio, 0, 0, ratio, canvas.width / 2, canvas.height / 2)
    radius = width * 0.401
    const r = radius
    ocean = c.createRadialGradient(-r * 0.45, -r * 0.66, 0, 0, 0, r)
    ocean.addColorStop(0, '#163c54')
    ocean.addColorStop(0.72, '#0b2037')
    ocean.addColorStop(1, '#061224')
    limb = c.createRadialGradient(0, 0, r, 0, 0, r * 1.22)
    limb.addColorStop(0, '#48d8c452')
    limb.addColorStop(0.18, '#4a90e22b')
    limb.addColorStop(1, '#4a90e200')
    light = c.createRadialGradient(0, 0, r * 0.8, 0, 0, r)
    light.addColorStop(0, '#4a90e200')
    light.addColorStop(0.87, '#4a90e234')
    light.addColorStop(1, '#80f5ea90')
    draw()
  }
  function tick(now) {
    const dt = Math.min(0.06, (now - last) / 1000)
    if (dt >= 1 / 33) {
      time += dt
      angle -= dt * 0.047
      last = now
      draw()
    }
    frame = requestAnimationFrame(tick)
  }
  function sync() {
    cancelAnimationFrame(frame)
    if (visible && !paused && !document.hidden && dragging === null) {
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
  }
  const sizeObserver = new ResizeObserver(resize)
  const viewObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })
  sizeObserver.observe(canvas)
  viewObserver.observe(canvas)
  resize()
  on(document, 'visibilitychange', sync)
  on(canvas, 'pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return
    canvas.setPointerCapture(e.pointerId)
    dragging = e.clientX
    sync()
  })
  on(canvas, 'pointermove', (e) => {
    if (dragging === null || !canvas.hasPointerCapture(e.pointerId)) return
    angle += (e.clientX - dragging) / radius
    dragging = e.clientX
    draw()
  })
  on(canvas, 'lostpointercapture', () => {
    dragging = null
    sync()
  })
  on(canvas, 'keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    angle += e.key === 'ArrowRight' ? 0.23 : -0.23
    draw()
  })
  return {
    setPaused(value) {
      paused = value
      sync()
    },
    destroy() {
      cancelAnimationFrame(frame)
      events.abort()
      sizeObserver.disconnect()
      viewObserver.disconnect()
    },
  }
}

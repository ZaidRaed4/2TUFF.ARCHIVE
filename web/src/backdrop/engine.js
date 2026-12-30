import { DISC, MAX_TOWERS, SPACING, TOWERS, VERTEX, WAVES } from './shaders.js'

const SOURCES = { waves: WAVES, towers: TOWERS, disc: DISC }
const FRAME_MS = 1000 / 30
const FADE_MS = 650
const PIXELS = { waves: 1400000, towers: 750000, disc: 1400000 }
const SLOW_MS = 48

function compile(gl, type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader))
  return shader
}

function makeProgram(gl, source) {
  const program = gl.createProgram()
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX))
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, source))
  gl.bindAttribLocation(program, 0, 'corner')
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program))
  const at = (name) => gl.getUniformLocation(program, name)
  return {
    program,
    size: at('u_size'),
    time: at('u_time'),
    fade: at('u_fade'),
    color: at('u_color'),
    towers: at('u_towers'),
    scan: at('u_scan'),
  }
}

export function startBackdrop(canvas, { towers, still, onFirstFrame }) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false, powerPreference: 'low-power' })
  if (!gl) return null

  const programs = {}
  const scans = new Map()
  const color = [0.3, 0.3, 0.3]
  let target = color
  let now = null
  let before = null
  let fadeFrom = 0
  let scan = null
  let quality = 1
  let slow = 0
  let last = 0
  let frame = 0
  let started = false
  let stopped = false

  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  gl.enable(gl.BLEND)
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  const resize = () => {
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    const scale = Math.min(window.devicePixelRatio || 1, Math.sqrt(PIXELS[now] / Math.max(1, width * height))) * quality
    const w = Math.max(1, Math.round(width * scale))
    const h = Math.max(1, Math.round(height * scale))
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }
  }

  const paint = (look, time, fade) => {
    programs[look] ??= makeProgram(gl, SOURCES[look])
    const use = programs[look]
    gl.useProgram(use.program)
    gl.uniform2f(use.size, canvas.width, canvas.height)
    gl.uniform1f(use.time, time)
    gl.uniform1f(use.fade, fade)
    gl.uniform3fv(use.color, color)
    if (use.towers) gl.uniform4fv(use.towers, towers)
    if (use.scan) {
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, scan)
      gl.uniform1i(use.scan, 0)
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  const draw = (at) => {
    resize()
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    const time = still ? 20 : at / 1000 + 20
    const fade = still ? 1 : Math.min(1, (at - fadeFrom) / FADE_MS)
    for (let i = 0; i < 3; i++) color[i] += (target[i] - color[i]) * (still ? 1 : 0.14)
    if (before && fade < 1) paint(before, time, 1)
    else before = null
    paint(now, time, before || !started ? fade * fade * (3 - 2 * fade) : 1)
    if (fade === 1) started = true
  }

  const tick = (at) => {
    if (stopped) return
    if (!still) frame = requestAnimationFrame(tick)
    if (!now || document.hidden || gl.isContextLost()) {
      last = 0
      return
    }
    const gap = at - last
    if (last && gap < FRAME_MS - 3) return
    if (last && started) {
      slow = gap > SLOW_MS && gap < 400 ? slow + 1 : Math.max(0, slow - 1)
      if (slow > 12 && quality > 0.45) {
        quality *= 0.75
        slow = 0
      }
    }
    last = at
    draw(at)
    onFirstFrame?.()
    onFirstFrame = null
  }

  const redraw = () => {
    if (still && !stopped) requestAnimationFrame(tick)
  }
  const observer = new ResizeObserver(redraw)
  observer.observe(canvas)

  const loadScan = (src) => {
    if (!scans.has(src)) {
      const texture = gl.createTexture()
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([4, 4, 8, 255]))
      scans.set(src, texture)
      const image = new Image()
      image.onload = () => {
        if (stopped) return
        gl.bindTexture(gl.TEXTURE_2D, texture)
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
        redraw()
      }
      image.src = src
    }
    return scans.get(src)
  }

  return {
    show(look, { tint, scanSrc }) {
      if (scanSrc) scan = loadScan(scanSrc)
      if (tint) {
        target = tint
        if (now !== 'waves') tint.forEach((value, i) => (color[i] = value))
      }
      if (look !== now) {
        before = now
        now = look
        fadeFrom = performance.now()
      }
      if (still) redraw()
      else if (!frame) frame = requestAnimationFrame(tick)
    },
    stop() {
      stopped = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}

function seeded(text) {
  let value = 2166136261
  for (const letter of text) value = Math.imul(value ^ letter.charCodeAt(0), 16777619)
  return () => {
    value = Math.imul(value ^ (value >>> 15), 2246822507)
    value = Math.imul(value ^ (value >>> 13), 3266489909)
    return ((value ^= value >>> 16) >>> 0) / 4294967296
  }
}

export function placeTowers(ids) {
  const cells = []
  for (let x = -4; x <= 4; x++) for (let z = -4; z <= 4; z++) cells.push([x, z, Math.hypot(x, z) + seeded(`${x},${z}`)() * 1.5])
  cells.sort((a, b) => a[2] - b[2])
  const towers = new Float32Array(MAX_TOWERS * 4)
  ids.slice(-MAX_TOWERS).forEach((id, index) => {
    const [x, z] = cells[index]
    towers.set([x * SPACING, z * SPACING, SPACING * 0.39, 0.3 + seeded(id)() ** 1.5 * 3.6], index * 4)
  })
  return towers
}

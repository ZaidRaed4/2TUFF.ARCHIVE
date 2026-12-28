import * as THREE from 'three'

const CORNER_STEPS = 10
const EDGE_STEPS = 6

function outline({ width, height, hingeCorner, openCorner }, inset = 0) {
  const x = width / 2
  const y = height / 2
  const corners = [
    [x - openCorner, y - openCorner, openCorner, 0],
    [-x + hingeCorner, y - hingeCorner, hingeCorner, 1],
    [-x + hingeCorner, -y + hingeCorner, hingeCorner, 2],
    [x - openCorner, -y + openCorner, openCorner, 3],
  ]
  return corners.flatMap(([cx, cy, radius, quarter]) =>
    Array.from({ length: CORNER_STEPS + 1 }, (_, i) => {
      const angle = ((quarter + i / CORNER_STEPS) * Math.PI) / 2
      const nx = Math.cos(angle)
      const ny = Math.sin(angle)
      return { x: cx + nx * (radius - inset), y: cy + ny * (radius - inset), nx, ny }
    }),
  )
}

const OPEN_SIDE = (CORNER_STEPS + 1) * 4 - 1

function surface() {
  const position = []
  const normal = []
  const uv = []
  const index = []
  return {
    vertex(p, n, t = [0, 0]) {
      position.push(...p)
      normal.push(...n)
      uv.push(...t)
      return position.length / 3 - 1
    },
    quad(a, b, c, d) {
      index.push(a, b, c, a, c, d)
    },
    build() {
      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3))
      geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3))
      geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
      geometry.setIndex(index)
      return geometry
    },
  }
}

function sweep(shape, rows, skipOpenSide = false) {
  const out = surface()
  const rings = rows.map(({ inset, z, tilt }) =>
    outline(shape, inset).map((p) => out.vertex([p.x, p.y, z], [p.nx * Math.cos(tilt), p.ny * Math.cos(tilt), Math.sin(tilt)])),
  )
  for (let r = 0; r < rings.length - 1; r++) {
    const count = rings[r].length
    for (let i = 0; i < count; i++) {
      if (skipOpenSide && i === OPEN_SIDE) continue
      const j = (i + 1) % count
      out.quad(rings[r][i], rings[r + 1][i], rings[r + 1][j], rings[r][j])
    }
  }
  return out.build()
}

function edgeRows(depth, radius, side) {
  const rows = Array.from({ length: EDGE_STEPS + 1 }, (_, i) => {
    const angle = ((i / EDGE_STEPS) * Math.PI) / 2
    return {
      inset: radius * (1 - Math.sin(angle)),
      z: side * (depth / 2 - radius * (1 - Math.cos(angle))),
      tilt: side * (Math.PI / 2 - angle),
    }
  })
  return side > 0 ? rows : rows.reverse()
}

function toPath(points, Type = THREE.Shape) {
  return new Type(points.map((p) => new THREE.Vector2(p.x, p.y)))
}

function slotShape({ widthMm, lengthMm, radiusMm }, grow = 0) {
  return {
    width: widthMm + grow * 2,
    height: lengthMm + grow * 2,
    hingeCorner: radiusMm + grow,
    openCorner: radiusMm + grow,
  }
}

const faceOpenSide = (geometry, x) => geometry.rotateY(Math.PI / 2).translate(x, 0, 0)

export function bodyGeometries(shape, depth, edge, slot) {
  const flat = depth / 2 - edge
  const face = new THREE.ShapeGeometry(toPath(outline(shape, edge)))
  const wallHeight = shape.height / 2 - shape.openCorner
  const wall = new THREE.Shape([
    new THREE.Vector2(-flat, -wallHeight),
    new THREE.Vector2(flat, -wallHeight),
    new THREE.Vector2(flat, wallHeight),
    new THREE.Vector2(-flat, wallHeight),
  ])
  if (slot) wall.holes.push(toPath(outline(slotShape(slot)), THREE.Path))

  return [
    face.clone().translate(0, 0, depth / 2),
    face.rotateY(Math.PI).translate(0, 0, -depth / 2),
    sweep(shape, edgeRows(depth, edge, 1)),
    sweep(shape, [{ inset: 0, z: flat, tilt: 0 }, { inset: 0, z: -flat, tilt: 0 }], true),
    sweep(shape, edgeRows(depth, edge, -1)),
    faceOpenSide(new THREE.ShapeGeometry(wall), shape.width / 2),
  ]
}

function recessGeometries(slot, x) {
  const walls = surface()
  const points = outline(slotShape(slot))
  const rim = points.map((p) => walls.vertex([x, p.y, -p.x], [0, -p.ny, p.nx]))
  const deep = points.map((p) => walls.vertex([x - slot.recessMm, p.y, -p.x], [0, -p.ny, p.nx]))
  points.forEach((_, i) => {
    const j = (i + 1) % points.length
    walls.quad(rim[i], rim[j], deep[j], deep[i])
  })
  return [walls.build(), faceOpenSide(new THREE.ShapeGeometry(toPath(points)), x - slot.recessMm)]
}

function rimGeometry(slot, x, thickness) {
  const ring = toPath(outline(slotShape(slot, thickness)))
  ring.holes.push(toPath(outline(slotShape(slot)), THREE.Path))
  return faceOpenSide(new THREE.ShapeGeometry(ring), x)
}

export function seamGeometry(shape, from, to, lift, slot) {
  const out = surface()
  const points = outline(shape, -lift)
  const start = CORNER_STEPS * 2 + 2
  const gap = slot ? slot.lengthMm / 2 : 0
  const strip = (a, b) => {
    const corners = [a, b].flatMap((p) => [from, to].map((z) => out.vertex([p.x, p.y, z], [p.nx, p.ny, 0])))
    out.quad(corners[0], corners[2], corners[3], corners[1])
  }
  for (let i = start; i < start + points.length; i++) {
    const a = points[i % points.length]
    const b = points[(i + 1) % points.length]
    const side = i % points.length
    if (side === CORNER_STEPS * 2 + 1) continue
    if (side === OPEN_SIDE && slot) {
      strip(a, { ...a, y: -gap })
      strip({ ...b, y: gap }, b)
      continue
    }
    strip(a, b)
  }
  return out.build()
}

function sleeveGeometries({ frontMm, spineMm, heightMm }, left, bend) {
  const depth = spineMm + (2 - Math.PI / 2) * bend
  const half = depth / 2
  const quarterTurn = (Math.PI * bend) / 4
  const y = heightMm / 2

  const at = (distance) => {
    const spineFlat = half - bend
    if (distance <= spineFlat) return { x: left, z: distance, nx: -1, nz: 0 }
    const angle = (distance - spineFlat) / bend
    if (angle <= Math.PI / 2) {
      return {
        x: left + bend * (1 - Math.cos(angle)),
        z: spineFlat + bend * Math.sin(angle),
        nx: -Math.cos(angle),
        nz: Math.sin(angle),
      }
    }
    return { x: left + bend + (distance - spineFlat - (Math.PI / 2) * bend), z: half, nx: 0, nz: 1 }
  }

  const middle = half - bend + quarterTurn
  const strip = (stops, place, u) => {
    const out = surface()
    const columns = stops.map((s) => {
      const p = place(s)
      return [-1, 1].map((end) => out.vertex([p.x, end * y, p.z], [p.nx, 0, p.nz], [u(s), end < 0 ? 0 : 1]))
    })
    for (let i = 0; i < columns.length - 1; i++) out.quad(columns[i][0], columns[i + 1][0], columns[i + 1][1], columns[i][1])
    return out.build()
  }

  const steps = (from, to, count) => Array.from({ length: count + 1 }, (_, i) => from + ((to - from) * i) / count)
  const bendEnd = middle + quarterTurn
  const cover = [...steps(middle, bendEnd, EDGE_STEPS), middle + frontMm]
  const mirror = (p) => ({ ...p, z: -p.z, nz: -p.nz })
  const spineStops = [...steps(-middle, -(half - bend), EDGE_STEPS), ...steps(half - bend, middle, EDGE_STEPS)]

  return {
    depth,
    right: at(middle + frontMm).x,
    front: strip(cover, at, (s) => (s - middle) / frontMm),
    back: strip([...cover].reverse(), (s) => mirror(at(s)), (s) => 1 - (s - middle) / frontMm),
    spine: strip(spineStops, (s) => (s < 0 ? mirror(at(-s)) : at(s)), (s) => (s + middle) / (middle * 2)),
  }
}

export function buildKeepCase({ widthMm, heightMm, depthMm, shell }) {
  const shape = { width: widthMm, height: heightMm, hingeCorner: shell.hingeCornerMm, openCorner: shell.openCornerMm }
  const right = widthMm / 2
  const top = heightMm / 2
  const flat = depthMm / 2 - shell.edgeMm
  const { slot } = shell

  return {
    sleeve: sleeveGeometries(shell.insert, -widthMm / 2 - 0.05, shell.edgeMm),
    body: bodyGeometries(shape, depthMm, shell.edgeMm, slot),
    recess: slot ? recessGeometries(slot, right) : [],
    rim: slot ? rimGeometry(slot, right + 0.03, 0.4) : null,
    seam: seamGeometry(shape, -0.14, 0.14, 0.03, slot),
    seamLight: seamGeometry(shape, 0.14, 0.4, 0.03, slot),
    ribs: [
      ...(shell.openRibs ?? []).map((v) => ({ position: [right + 0.02, (v - 0.5) * heightMm, -flat / 2], size: [0.04, 0.6, flat] })),
      ...(shell.endRibs ?? []).flatMap((u) =>
        [1, -1].map((end) => ({ position: [(u - 0.5) * widthMm, end * (top + 0.02), -flat / 2], size: [0.6, 0.04, flat] })),
      ),
    ],
    catches: (shell.catches ?? []).map((v) => ({ position: [right + 0.03, (v - 0.5) * heightMm, -1.1], size: [0.06, 11, 2] })),
  }
}

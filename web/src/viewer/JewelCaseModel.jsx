import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { MM_TO_UNITS } from './CaseModel.jsx'
import { bodyGeometries, seamGeometry } from './keepCaseGeometry.js'
import { lineMaterial, plasticMaterial } from './plastic.js'

function stripeTexture(repeat, stops) {
  const canvas = document.createElement('canvas')
  canvas.width = 32
  canvas.height = 1
  const ctx = canvas.getContext('2d')
  const gradient = ctx.createLinearGradient(0, 0, 32, 0)
  stops.forEach(([at, color]) => gradient.addColorStop(at, color))
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 32, 1)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.wrapS = THREE.RepeatWrapping
  texture.repeat.set(repeat, 1)
  texture.anisotropy = 8
  return texture
}

const CLEAR_RIB = [
  [0, 'rgba(255,255,255,0.05)'],
  [0.45, 'rgba(240,244,250,0.6)'],
  [0.6, 'rgba(240,244,250,0.6)'],
  [1, 'rgba(255,255,255,0.05)'],
]

const DARK_RIB = [
  [0, '#17171a'],
  [0.5, '#4a4a51'],
  [1, '#17171a'],
]

const clearRibs = (lengthMm, pitchMm) =>
  new THREE.MeshStandardMaterial({
    map: stripeTexture(Math.round(lengthMm / pitchMm), CLEAR_RIB),
    roughness: 0.3,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    side: THREE.DoubleSide,
  })

export default function JewelCaseModel({ template, textures }) {
  const { widthMm, heightMm, depthMm, shell } = template
  const { booklet, inlay, label, ribs, wallMm, hingeMm } = shell
  const right = widthMm / 2
  const top = heightMm / 2
  const front = depthMm / 2
  const ribDepth = depthMm - shell.edgeMm * 2
  const wing = (heightMm - ribs.gripMm) / 2 - shell.cornerMm

  const parts = useMemo(() => {
    const shape = { width: widthMm, height: heightMm, hingeCorner: shell.cornerMm, openCorner: shell.cornerMm }
    return {
      body: bodyGeometries(shape, depthMm, shell.edgeMm, null),
      seam: seamGeometry(shape, -0.12, 0.12, 0.04, null),
    }
  }, [widthMm, heightMm, depthMm, shell])

  const materials = useMemo(() => {
    const print = (map) => new THREE.MeshStandardMaterial({ map, roughness: 0.75 })
    return {
      front: print(textures.front),
      back: print(textures.back),
      spine: print(textures.spine),
      paper: new THREE.MeshStandardMaterial({ color: '#e6e3dc', roughness: 0.95 }),
      tray: new THREE.MeshStandardMaterial({ color: shell.trayColor, roughness: 0.6 }),
      trayRibs: new THREE.MeshStandardMaterial({
        map: stripeTexture(Math.round((hingeMm - 2.6) / ribs.pitchMm), DARK_RIB),
        roughness: 0.45,
      }),
      endRibs: clearRibs(widthMm, ribs.pitchMm),
      openRibs: clearRibs(wing, ribs.pitchMm),
      grip: clearRibs(ribDepth, ribs.gripPitchMm),
      far: plasticMaterial(shell.plastic, THREE.BackSide),
      near: plasticMaterial(shell.plastic, THREE.FrontSide),
      dark: lineMaterial(shell.plastic.seamColor, 0.7),
      light: lineMaterial('#f5f7fb', 0.5),
    }
  }, [textures, shell, hingeMm, ribs, widthMm, wing, ribDepth])

  useEffect(() => () => [...parts.body, parts.seam].forEach((g) => g.dispose()), [parts])
  useEffect(
    () => () =>
      Object.values(materials).forEach((m) => {
        if (m.map && !Object.values(textures).includes(m.map)) m.map.dispose()
        m.dispose()
      }),
    [materials, textures],
  )

  const floor = -front + wallMm + 0.3
  const lid = front - wallMm
  const trayTop = lid - booklet.thickMm - 0.4
  const trayLeft = -right + hingeMm
  const trayRight = right - wallMm - 1
  const stripWidth = hingeMm - 2.6
  const trayHeight = heightMm - wallMm * 4
  const bookletX = right - booklet.openGapMm - booklet.widthMm / 2
  const { paper } = materials

  return (
    <group scale={MM_TO_UNITS}>
      <mesh material={materials.tray} position={[(trayLeft + trayRight) / 2, 0, (floor + trayTop) / 2]}>
        <boxGeometry args={[trayRight - trayLeft, trayHeight, trayTop - floor]} />
      </mesh>
      <mesh material={materials.tray} position={[-right + 1.6 + stripWidth / 2, 0, (floor + lid) / 2]}>
        <boxGeometry args={[stripWidth, trayHeight, lid - floor]} />
      </mesh>
      <mesh material={materials.trayRibs} position={[-right + 1.6 + stripWidth / 2, 0, lid + 0.02]}>
        <planeGeometry args={[stripWidth, trayHeight]} />
      </mesh>

      <mesh material={[paper, paper, paper, paper, materials.front, paper]} position={[bookletX, 0, lid - booklet.thickMm / 2]}>
        <boxGeometry args={[booklet.widthMm, booklet.heightMm, booklet.thickMm]} />
      </mesh>
      <mesh material={materials.back} position={[0, 0, floor - 0.1]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[inlay.widthMm, inlay.heightMm]} />
      </mesh>
      <mesh material={materials.spine} position={[-right + wallMm, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[label.widthMm, label.heightMm]} />
      </mesh>

      {parts.body.map((geometry, i) => (
        <group key={i}>
          <mesh geometry={geometry} material={materials.far} renderOrder={1} />
          <mesh geometry={geometry} material={materials.near} renderOrder={3} />
        </group>
      ))}

      {[1, -1].map((end) => (
        <group key={end}>
          <mesh material={materials.endRibs} position={[0, end * (top - 0.1), 0]} rotation={[(-end * Math.PI) / 2, 0, 0]} renderOrder={2}>
            <planeGeometry args={[widthMm - 1.6, ribDepth]} />
          </mesh>
          <group position={[right - 0.1, (end * (ribs.gripMm + wing)) / 2, 0]} rotation={[0, Math.PI / 2, 0]}>
            <mesh material={materials.openRibs} rotation={[0, 0, Math.PI / 2]} renderOrder={2}>
              <planeGeometry args={[wing, ribDepth]} />
            </mesh>
          </group>
          {shell.dimples.map((at) => (
            <mesh key={at} material={materials.light} position={[(at - 0.5) * widthMm, end * (top + 0.03), 3]} rotation={[(-end * Math.PI) / 2, 0, 0]} renderOrder={4}>
              <circleGeometry args={[0.9, 20]} />
            </mesh>
          ))}
        </group>
      ))}
      <mesh material={materials.grip} position={[right - 0.1, 0, 0]} rotation={[0, Math.PI / 2, 0]} renderOrder={2}>
        <planeGeometry args={[ribDepth, ribs.gripMm]} />
      </mesh>

      <mesh geometry={parts.seam} material={materials.dark} renderOrder={4} />
      {[
        [0, materials.dark],
        [0.5, materials.light],
      ].map(([shift, material]) => (
        <mesh key={shift} material={material} position={[-right + hingeMm - 0.7 + shift, 0, front + 0.02]} renderOrder={4}>
          <planeGeometry args={[0.28, heightMm - 2]} />
        </mesh>
      ))}
    </group>
  )
}

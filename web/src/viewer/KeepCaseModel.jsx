import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { MM_TO_UNITS } from './CaseModel.jsx'
import { buildKeepCase } from './keepCaseGeometry.js'
import { lineMaterial, plasticMaterial } from './plastic.js'

const MIN_SHINE = 0.001

function solidPlastic({ color, roughness }) {
  return new THREE.MeshPhysicalMaterial({ color, roughness, clearcoat: 0.25, clearcoatRoughness: 0.4 })
}

export default function KeepCaseModel({ template, textures }) {
  const gl = useThree((state) => state.gl)
  const { shell, viewerConfig } = template
  const [hovered, setHovered] = useState(false)
  const shine = useRef(0)

  const parts = useMemo(() => buildKeepCase(template), [template])

  const solid = shell.plastic.opacity === 1

  const materials = useMemo(() => {
    const lineColor = shell.plastic.lineColor ?? '#f3f6fc'
    const maxAnisotropy = gl.capabilities.getMaxAnisotropy()
    for (const texture of Object.values(textures)) {
      texture.anisotropy = maxAnisotropy
      texture.needsUpdate = true
    }
    const sleeve = (map) =>
      new THREE.MeshPhysicalMaterial({
        map,
        roughness: 0.8,
        clearcoat: MIN_SHINE,
        clearcoatRoughness: viewerConfig.clearcoatRoughness,
      })
    return {
      front: sleeve(textures.front),
      spine: sleeve(textures.spine),
      back: sleeve(textures.back),
      paper: new THREE.MeshStandardMaterial({ color: '#d9dce2', roughness: 0.95, side: THREE.BackSide }),
      far: solid ? null : plasticMaterial(shell.plastic, THREE.BackSide),
      near: solid ? solidPlastic(shell.plastic) : plasticMaterial(shell.plastic, THREE.FrontSide),
      recess: new THREE.MeshStandardMaterial({
        color: shell.plastic.recessColor,
        roughness: 0.7,
        transparent: !solid,
        opacity: solid ? 1 : 0.5,
        depthWrite: solid,
        side: THREE.DoubleSide,
      }),
      dark: lineMaterial(shell.plastic.seamColor, 0.75),
      light: lineMaterial(lineColor, 0.55),
      faint: lineMaterial(lineColor, 0.35),
    }
  }, [gl, textures, shell, solid, viewerConfig])

  useEffect(
    () => () => {
      const { sleeve } = parts
      ;[sleeve.front, sleeve.back, sleeve.spine, ...parts.body, ...parts.recess, parts.rim, parts.seam, parts.seamLight].forEach((g) => g?.dispose())
    },
    [parts],
  )
  useEffect(() => () => Object.values(materials).forEach((m) => m?.dispose()), [materials])

  useFrame((_, delta) => {
    const target = hovered ? 1 : 0
    if (shine.current === target) return
    shine.current = THREE.MathUtils.damp(shine.current, target, 4, delta)
    if (Math.abs(shine.current - target) < 0.002) shine.current = target
    const clearcoat = Math.max(MIN_SHINE, viewerConfig.clearcoat * shine.current)
    ;[materials.front, materials.spine, materials.back].forEach((material) => {
      material.clearcoat = clearcoat
    })
  })

  const { sleeve } = parts
  const { insert, filmLipMm, slot } = shell
  const face = sleeve.depth / 2
  const offsetY = insert.offsetYMm ?? 0
  const lines = [1, -1].flatMap((side) => [
    { position: [sleeve.right + filmLipMm, offsetY, side * (face + 0.01)], size: [0.18, insert.heightMm + 1.2, 0.02] },
    ...[1, -1].map((end) => ({
      position: [(sleeve.right + filmLipMm - template.widthMm / 2 + 2) / 2, offsetY + end * (insert.heightMm / 2 + 0.5), side * (face + 0.01)],
      size: [sleeve.right + filmLipMm + template.widthMm / 2 - 2, 0.14, 0.02],
    })),
  ])
  if (slot) lines.push({ position: [template.widthMm / 2 - slot.recessMm + 0.05, 0, 0], size: [0.04, slot.lengthMm - 1, 0.5] })

  return (
    <group
      scale={MM_TO_UNITS}
      onPointerOver={(event) => {
        event.stopPropagation()
        setHovered(true)
      }}
      onPointerOut={() => setHovered(false)}
    >
      {['front', 'spine', 'back'].map((name) => (
        <group key={name} position-y={offsetY}>
          <mesh geometry={sleeve[name]} material={materials[name]} />
          <mesh geometry={sleeve[name]} material={materials.paper} />
        </group>
      ))}
      {parts.recess.map((geometry, i) => (
        <mesh key={i} geometry={geometry} material={materials.recess} renderOrder={1} />
      ))}
      {parts.body.map((geometry, i) => (
        <group key={i}>
          {!solid && <mesh geometry={geometry} material={materials.far} renderOrder={1} />}
          <mesh geometry={geometry} material={materials.near} renderOrder={2} />
        </group>
      ))}
      {parts.rim && <mesh geometry={parts.rim} material={materials.light} renderOrder={3} />}
      <mesh geometry={parts.seam} material={materials.dark} renderOrder={3} />
      <mesh geometry={parts.seamLight} material={materials.light} renderOrder={3} />
      {[...parts.ribs, ...lines].map(({ position, size }, i) => (
        <mesh key={i} position={position} material={materials.faint} renderOrder={3}>
          <boxGeometry args={size} />
        </mesh>
      ))}
      {parts.catches.map(({ position, size }, i) => (
        <mesh key={i} position={position} material={materials.faint} renderOrder={3}>
          <boxGeometry args={size} />
        </mesh>
      ))}
    </group>
  )
}

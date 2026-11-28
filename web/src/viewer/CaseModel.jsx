import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

export const MM_TO_UNITS = 0.01

const MIN_SHINE = 0.001

export default function CaseModel({ template, textures }) {
  const gl = useThree((state) => state.gl)
  const { widthMm, heightMm, depthMm, viewerConfig } = template
  const [hovered, setHovered] = useState(false)
  const shine = useRef(0)

  const { materials, sleeves } = useMemo(() => {
    const maxAnisotropy = gl.capabilities.getMaxAnisotropy()
    for (const texture of Object.values(textures)) {
      texture.anisotropy = maxAnisotropy
      texture.needsUpdate = true
    }

    const sleeve = (map) =>
      new THREE.MeshPhysicalMaterial({
        map,
        roughness: 0.85,
        clearcoat: MIN_SHINE,
        clearcoatRoughness: viewerConfig.clearcoatRoughness,
      })

    const plastic = new THREE.MeshPhysicalMaterial({
      color: viewerConfig.caseColor,
      roughness: 0.45,
      clearcoat: 0.3,
    })

    const spine = sleeve(textures.spine)
    const front = sleeve(textures.front)
    const back = sleeve(textures.back)
    return { materials: [plastic, spine, plastic, plastic, front, back], sleeves: [spine, front, back] }
  }, [gl, textures, viewerConfig])

  useEffect(() => () => new Set(materials).forEach((m) => m.dispose()), [materials])

  useFrame((_, delta) => {
    const target = hovered ? 1 : 0
    if (shine.current === target) return
    shine.current = THREE.MathUtils.damp(shine.current, target, 4, delta)
    if (Math.abs(shine.current - target) < 0.002) shine.current = target
    const clearcoat = Math.max(MIN_SHINE, viewerConfig.clearcoat * shine.current)
    sleeves.forEach((material) => {
      material.clearcoat = clearcoat
    })
  })

  return (
    <mesh
      material={materials}
      onPointerOver={(event) => {
        event.stopPropagation()
        setHovered(true)
      }}
      onPointerOut={() => setHovered(false)}
    >
      <boxGeometry args={[widthMm * MM_TO_UNITS, heightMm * MM_TO_UNITS, depthMm * MM_TO_UNITS]} />
    </mesh>
  )
}

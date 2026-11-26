import { useEffect, useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'

export const MM_TO_UNITS = 0.01

export default function CaseModel({ template, textures }) {
  const gl = useThree((state) => state.gl)
  const { widthMm, heightMm, depthMm, viewerConfig } = template

  const materials = useMemo(() => {
    const maxAnisotropy = gl.capabilities.getMaxAnisotropy()
    for (const texture of Object.values(textures)) {
      texture.anisotropy = maxAnisotropy
      texture.needsUpdate = true
    }

    const sleeve = (map) =>
      new THREE.MeshPhysicalMaterial({
        map,
        roughness: 0.85,
        clearcoat: viewerConfig.clearcoat,
        clearcoatRoughness: viewerConfig.clearcoatRoughness,
      })

    const plastic = new THREE.MeshPhysicalMaterial({
      color: viewerConfig.caseColor,
      roughness: 0.45,
      clearcoat: 0.3,
    })

    return [plastic, sleeve(textures.spine), plastic, plastic, sleeve(textures.front), sleeve(textures.back)]
  }, [gl, textures, viewerConfig])

  useEffect(() => () => new Set(materials).forEach((m) => m.dispose()), [materials])

  return (
    <mesh material={materials}>
      <boxGeometry args={[widthMm * MM_TO_UNITS, heightMm * MM_TO_UNITS, depthMm * MM_TO_UNITS]} />
    </mesh>
  )
}

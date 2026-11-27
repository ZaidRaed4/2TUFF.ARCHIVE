import { useEffect, useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { MM_TO_UNITS } from './CaseModel.jsx'

function roundedRect(width, height, radius) {
  const x = -width / 2
  const y = -height / 2
  const shape = new THREE.Shape()
  shape.moveTo(x + radius, y)
  shape.lineTo(x + width - radius, y)
  shape.quadraticCurveTo(x + width, y, x + width, y + radius)
  shape.lineTo(x + width, y + height - radius)
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  shape.lineTo(x + radius, y + height)
  shape.quadraticCurveTo(x, y + height, x, y + height - radius)
  shape.lineTo(x, y + radius)
  shape.quadraticCurveTo(x, y, x + radius, y)
  return shape
}

function faceGeometry(shape, width, height) {
  const geometry = new THREE.ShapeGeometry(shape, 12)
  const position = geometry.attributes.position
  const uv = geometry.attributes.uv
  for (let i = 0; i < position.count; i++) {
    uv.setXY(i, position.getX(i) / width + 0.5, position.getY(i) / height + 0.5)
  }
  uv.needsUpdate = true
  return geometry
}

export default function CardModel({ template, textures }) {
  const gl = useThree((state) => state.gl)
  const { widthMm, heightMm, depthMm, cornerMm, viewerConfig } = template
  const width = widthMm * MM_TO_UNITS
  const height = heightMm * MM_TO_UNITS
  const depth = depthMm * MM_TO_UNITS

  const parts = useMemo(() => {
    const maxAnisotropy = gl.capabilities.getMaxAnisotropy()
    for (const texture of Object.values(textures)) {
      texture.anisotropy = maxAnisotropy
      texture.needsUpdate = true
    }
    const shape = roundedRect(width, height, cornerMm * MM_TO_UNITS)
    return {
      face: faceGeometry(shape, width, height),
      edge: new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 12 }),
      front: new THREE.MeshPhysicalMaterial({
        map: textures.front,
        roughness: 0.6,
        clearcoat: 0.45,
        clearcoatRoughness: 0.12,
        iridescence: viewerConfig.foil,
        iridescenceIOR: 1.3,
        envMapIntensity: 0.55,
      }),
      back: new THREE.MeshPhysicalMaterial({ map: textures.back, roughness: 0.75, clearcoat: 0.12, envMapIntensity: 0.55 }),
      side: new THREE.MeshStandardMaterial({ color: viewerConfig.edgeColor, roughness: 0.85 }),
    }
  }, [gl, textures, width, height, depth, cornerMm, viewerConfig])

  useEffect(
    () => () => {
      parts.face.dispose()
      parts.edge.dispose()
      parts.front.dispose()
      parts.back.dispose()
      parts.side.dispose()
    },
    [parts],
  )

  const lift = depth / 2 + 0.0002

  return (
    <group>
      <mesh geometry={parts.edge} material={parts.side} position={[0, 0, -depth / 2]} />
      <mesh geometry={parts.face} material={parts.front} position={[0, 0, lift]} />
      <mesh geometry={parts.face} material={parts.back} position={[0, 0, -lift]} rotation={[0, Math.PI, 0]} />
    </group>
  )
}

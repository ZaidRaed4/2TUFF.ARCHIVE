import { Suspense, useEffect, useMemo } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import CaseModel, { MM_TO_UNITS } from './CaseModel.jsx'
import CardModel from './CardModel.jsx'
import { makePlaceholderTextures } from './placeholderTextures.js'

function StudioEnvironment({ intensity = 0.4 }) {
  const gl = useThree((state) => state.gl)
  const scene = useThree((state) => state.scene)

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const room = new RoomEnvironment()
    const envMap = pmrem.fromScene(room, 0.04).texture
    scene.environment = envMap
    scene.environmentIntensity = intensity

    return () => {
      scene.environment = null
      envMap.dispose()
      room.dispose?.()
      pmrem.dispose()
    }
  }, [gl, scene, intensity])

  return null
}

function Scanned({ template, scans }) {
  const textures = useTexture(scans)
  Object.values(textures).forEach((texture) => {
    if (texture.colorSpace !== THREE.SRGBColorSpace) {
      texture.colorSpace = THREE.SRGBColorSpace
      texture.needsUpdate = true
    }
  })
  const Model = template.kind === 'card' ? CardModel : CaseModel
  return <Model template={template} textures={textures} />
}

function PlaceholderCase({ template }) {
  const placeholders = useMemo(() => makePlaceholderTextures(template), [template])
  useEffect(() => () => Object.values(placeholders).forEach((t) => t.dispose()), [placeholders])
  return <CaseModel template={template} textures={placeholders} />
}

function Ready({ onReady }) {
  useEffect(() => {
    onReady?.()
  }, [])
  return null
}

export default function ItemViewer({ template, scans, zoom = 2.27, onReady }) {
  const size = template.heightMm * MM_TO_UNITS
  const distance = size * zoom

  return (
    <div className="viewer">
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, distance], fov: 35, near: 0.01, far: 50 }}>
        <hemisphereLight args={['#ffffff', '#3a3a48', 1.25]} />
        <directionalLight position={[4, 2.5, 1]} intensity={1.4} />
        <StudioEnvironment intensity={0.22} />

        <Suspense fallback={null}>
          {scans ? <Scanned template={template} scans={scans} /> : <PlaceholderCase template={template} />}
          <Ready onReady={onReady} />
        </Suspense>

        <OrbitControls makeDefault enablePan minDistance={size * 0.7} maxDistance={size * 3.6} />
      </Canvas>
    </div>
  )
}

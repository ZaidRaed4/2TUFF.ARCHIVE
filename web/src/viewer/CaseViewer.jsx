import { useEffect, useMemo } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import CaseModel from './CaseModel.jsx'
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

export default function CaseViewer({ template, textures }) {
  const placeholders = useMemo(() => makePlaceholderTextures(template), [template])
  useEffect(() => () => Object.values(placeholders).forEach((t) => t.dispose()), [placeholders])

  return (
    <div className="viewer">
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 3.8], fov: 35, near: 0.05, far: 50 }}>
        <hemisphereLight args={['#ffffff', '#3a3a48', 1.0]} />
        <directionalLight position={[2, 3, 4]} intensity={0.9} />
        <StudioEnvironment />

        <CaseModel template={template} textures={textures ?? placeholders} />

        <OrbitControls makeDefault enablePan minDistance={1.2} maxDistance={6} />
      </Canvas>
    </div>
  )
}

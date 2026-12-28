import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import CaseModel, { MM_TO_UNITS } from './CaseModel.jsx'
import CardModel from './CardModel.jsx'
import JewelCaseModel from './JewelCaseModel.jsx'
import KeepCaseModel from './KeepCaseModel.jsx'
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

const MODELS = { case: CaseModel, card: CardModel, keepcase: KeepCaseModel, jewelcase: JewelCaseModel }

function Scanned({ template, scans }) {
  const textures = useTexture(scans)
  Object.values(textures).forEach((texture) => {
    if (texture.colorSpace !== THREE.SRGBColorSpace) {
      texture.colorSpace = THREE.SRGBColorSpace
      texture.needsUpdate = true
    }
  })
  const Model = MODELS[template.kind]
  return <Model template={template} textures={textures} />
}

const SPIN_SPEED = 0.45
const SPIN_RESUME_MS = 2500
const HOME_EASE = 6
const HOME_EPSILON = 0.0005

const wrapAngle = (angle) => THREE.MathUtils.euclideanModulo(angle + Math.PI, Math.PI * 2) - Math.PI

function Turntable({ enabled, distance, homing, children }) {
  const group = useRef(null)
  const speed = useRef(0)
  const held = useRef(false)
  const resumeAt = useRef(0)
  const orbit = useMemo(() => new THREE.Spherical(), [])
  const offset = useMemo(() => new THREE.Vector3(), [])
  const origin = useMemo(() => new THREE.Vector3(), [])
  const controls = useThree((state) => state.controls)
  const camera = useThree((state) => state.camera)

  useEffect(() => {
    if (!controls) return
    const start = () => {
      held.current = true
      homing.current = false
    }
    const end = () => {
      held.current = false
      resumeAt.current = performance.now() + SPIN_RESUME_MS
    }
    controls.addEventListener('start', start)
    controls.addEventListener('end', end)
    return () => {
      controls.removeEventListener('start', start)
      controls.removeEventListener('end', end)
    }
  }, [controls, homing])

  const goHome = (delta) => {
    const model = group.current
    const ease = 1 - Math.exp(-HOME_EASE * delta)
    model.rotation.y = THREE.MathUtils.damp(wrapAngle(model.rotation.y), 0, HOME_EASE, delta)

    orbit.setFromVector3(offset.copy(camera.position).sub(controls.target))
    orbit.theta = THREE.MathUtils.damp(wrapAngle(orbit.theta), 0, HOME_EASE, delta)
    orbit.phi = THREE.MathUtils.damp(orbit.phi, Math.PI / 2, HOME_EASE, delta)
    orbit.radius = THREE.MathUtils.damp(orbit.radius, distance, HOME_EASE, delta)
    controls.target.lerp(origin, ease)
    camera.position.copy(controls.target).add(offset.setFromSpherical(orbit))
    camera.lookAt(controls.target)

    const settled =
      Math.abs(model.rotation.y) < HOME_EPSILON &&
      Math.abs(orbit.theta) < HOME_EPSILON &&
      Math.abs(orbit.phi - Math.PI / 2) < HOME_EPSILON &&
      Math.abs(orbit.radius - distance) < distance * HOME_EPSILON &&
      controls.target.length() < distance * HOME_EPSILON
    if (!settled) return

    model.rotation.y = 0
    controls.target.copy(origin)
    camera.position.set(0, 0, distance)
    camera.lookAt(origin)
    homing.current = false
    resumeAt.current = performance.now() + SPIN_RESUME_MS
  }

  useFrame((_, delta) => {
    if (homing.current && controls) {
      speed.current = 0
      goHome(delta)
      return
    }
    const spinning = enabled && !held.current && performance.now() > resumeAt.current
    speed.current = THREE.MathUtils.damp(speed.current, spinning ? SPIN_SPEED : 0, 3, delta)
    if (speed.current < 0.0005 && !spinning) speed.current = 0
    group.current.rotation.y += speed.current * delta
  })

  return <group ref={group}>{children}</group>
}

function PlaceholderCase({ template }) {
  const placeholders = useMemo(() => makePlaceholderTextures(template), [template])
  useEffect(() => () => Object.values(placeholders).forEach((t) => t.dispose()), [placeholders])
  const Model = MODELS[template.kind]
  return <Model template={template} textures={placeholders} />
}

function Ready({ onReady }) {
  useEffect(() => {
    onReady?.()
  }, [])
  return null
}

const FOV = 35
const SIDE_ROOM = 1.12

function Scene({ template, scans, size, zoom, spin, homing, onReady }) {
  const camera = useThree((state) => state.camera)
  const aspect = useThree((state) => state.size.width / state.size.height)
  const fitWidth = (template.widthMm * MM_TO_UNITS * SIDE_ROOM) / (2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * aspect)
  const distance = Math.max(size * zoom, fitWidth)

  useEffect(() => {
    camera.position.set(0, 0, distance)
  }, [camera, distance])

  return (
    <>
      <hemisphereLight args={['#ffffff', '#3a3a48', 1.25]} />
      <directionalLight position={[4, 2.5, 1]} intensity={1.4} />
      <StudioEnvironment intensity={0.22} />

      <Suspense fallback={null}>
        <Turntable enabled={spin} distance={distance} homing={homing}>
          {scans ? <Scanned template={template} scans={scans} /> : <PlaceholderCase template={template} />}
        </Turntable>
        <Ready onReady={onReady} />
      </Suspense>

      <OrbitControls makeDefault enablePan minDistance={size * 0.7} maxDistance={Math.max(size * 3.6, distance)} />
    </>
  )
}

export default function ItemViewer({ template, scans, zoom = 2.27, spin = true, onReady }) {
  const size = (template.viewMm ?? template.heightMm) * MM_TO_UNITS
  const homing = useRef(false)

  return (
    <div
      className="viewer"
      onDoubleClick={() => {
        homing.current = true
      }}
    >
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, size * zoom], fov: FOV, near: 0.01, far: 50 }}>
        <Scene template={template} scans={scans} size={size} zoom={zoom} spin={spin} homing={homing} onReady={onReady} />
      </Canvas>
    </div>
  )
}

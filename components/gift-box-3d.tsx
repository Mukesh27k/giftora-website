'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, RoundedBox } from '@react-three/drei'
import type { MotionValue } from 'framer-motion'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const range = (p: number, a: number, b: number) => clamp01((p - a) / (b - a))
const smooth = (t: number) => t * t * (3 - 2 * t)

const BASE_W = 2
const BASE_H = 1.3
const LID_W = 2.12
const LID_H = 0.38
const LID_TOP = BASE_H + 0.18
const TAU = Math.PI * 2

const BURGUNDY = '#5c1529'
const GOLD = '#d6b77a'

function useRadialSprite() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 64
    const ctx = canvas.getContext('2d')!
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
    g.addColorStop(0, 'rgba(255,246,220,1)')
    g.addColorStop(0.35, 'rgba(232,206,150,0.8)')
    g.addColorStop(1, 'rgba(214,183,122,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 64, 64)
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [])
}

function useVerticalFade() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1
    canvas.height = 128
    const ctx = canvas.getContext('2d')!
    const g = ctx.createLinearGradient(0, 0, 0, 128)
    g.addColorStop(0, '#000')
    g.addColorStop(1, '#fff')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 1, 128)
    return new THREE.CanvasTexture(canvas)
  }, [])
}

function Particles({ count, intensity }: { count: number; intensity: React.MutableRefObject<number> }) {
  const sprite = useRadialSprite()
  const pointsRef = useRef<THREE.Points>(null)
  const matRef = useRef<THREE.PointsMaterial>(null)

  const seeds = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 1.5,
        z: (Math.random() - 0.5) * 1.5,
        speed: 0.08 + Math.random() * 0.18,
        phase: Math.random(),
        sway: Math.random() * TAU,
      })),
    [count],
  )
  const positions = useMemo(() => new Float32Array(count * 3), [count])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const k = intensity.current
    if (matRef.current) matRef.current.opacity = k
    if (!pointsRef.current || k <= 0.001) return
    for (let i = 0; i < count; i++) {
      const s = seeds[i]
      const life = (t * s.speed + s.phase) % 1
      const spread = 1 + life * 1.6
      positions[i * 3] = s.x * spread + Math.sin(t * 0.8 + s.sway) * 0.12
      positions[i * 3 + 1] = BASE_H + life * 3.4 * (0.4 + 0.6 * k)
      positions[i * 3 + 2] = s.z * spread + Math.cos(t * 0.7 + s.sway) * 0.12
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        ref={matRef}
        map={sprite}
        size={0.09}
        sizeAttenuation
        transparent
        opacity={0}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function Bow({ material }: { material: THREE.Material }) {
  return (
    <group position={[0, LID_TOP, 0]}>
      <mesh material={material} position={[-0.3, 0.16, 0]} rotation={[0.25, 0.35, 0.45]} scale={[1.05, 0.72, 1]} castShadow>
        <torusGeometry args={[0.3, 0.07, 20, 64]} />
      </mesh>
      <mesh material={material} position={[0.3, 0.16, 0]} rotation={[0.25, -0.35, -0.45]} scale={[1.05, 0.72, 1]} castShadow>
        <torusGeometry args={[0.3, 0.07, 20, 64]} />
      </mesh>
      <mesh material={material} position={[0, 0.07, 0]} scale={[1, 0.8, 0.9]} castShadow>
        <sphereGeometry args={[0.13, 32, 32]} />
      </mesh>
      <mesh material={material} position={[-0.3, 0.015, 0.32]} rotation={[0, 0.7, 0.04]}>
        <boxGeometry args={[0.62, 0.02, 0.2]} />
      </mesh>
      <mesh material={material} position={[0.3, 0.015, 0.32]} rotation={[0, -0.7, -0.04]}>
        <boxGeometry args={[0.62, 0.02, 0.2]} />
      </mesh>
    </group>
  )
}

function GiftBox({ progress, particleCount }: { progress: MotionValue<number>; particleCount: number }) {
  const { size, camera } = useThree()
  const isMobile = size.width < 768

  const root = useRef<THREE.Group>(null)
  const spin = useRef<THREE.Group>(null)
  const lidPivot = useRef<THREE.Group>(null)
  const ribbon = useRef<THREE.Group>(null)
  const bow = useRef<THREE.Group>(null)
  const innerGlow = useRef<THREE.MeshBasicMaterial>(null)
  const beam = useRef<THREE.MeshBasicMaterial>(null)
  const innerLight = useRef<THREE.PointLight>(null)
  const angle = useRef(0.6)
  const glow = useRef(0)
  const lookTarget = useMemo(() => new THREE.Vector3(), [])

  const fade = useVerticalFade()

  const burgundy = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: BURGUNDY,
        roughness: 0.52,
        clearcoat: 0.35,
        clearcoatRoughness: 0.35,
        sheen: 0.7,
        sheenRoughness: 0.6,
        sheenColor: new THREE.Color('#b0506c'),
      }),
    [],
  )
  const ribbonMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: GOLD,
        metalness: 0.6,
        roughness: 0.26,
        sheen: 1,
        sheenColor: new THREE.Color('#fff1cf'),
        clearcoat: 0.6,
        transparent: true,
      }),
    [],
  )
  const goldTrim = useMemo(
    () => new THREE.MeshStandardMaterial({ color: GOLD, metalness: 0.85, roughness: 0.22 }),
    [],
  )

  useFrame((state, delta) => {
    const p = progress.get()
    const t = state.clock.elapsedTime
    const dt = Math.min(delta, 0.05)

    const loosen = smooth(range(p, 0.1, 0.36))
    const open = smooth(range(p, 0.32, 0.66))
    const burst = smooth(range(p, 0.5, 0.84))
    const center = smooth(range(p, 0.06, 0.4))
    const approach = smooth(range(p, 0.7, 1))

    const idle = 1 - smooth(range(p, 0.18, 0.34))
    angle.current += dt * 0.32 * idle
    const snap = Math.round(angle.current / TAU) * TAU
    const settle = smooth(range(p, 0.2, 0.42))

    if (spin.current) {
      spin.current.rotation.y = THREE.MathUtils.lerp(angle.current, snap, settle)
      spin.current.rotation.x = Math.sin(t * 0.6) * 0.04 * (1 - open)
      spin.current.rotation.z = Math.cos(t * 0.5) * 0.025 * (1 - open)
    }

    if (root.current) {
      const startX = isMobile ? 0 : 1.75
      const startY = isMobile ? -1.25 : -0.45
      const scale = isMobile ? 0.72 + center * 0.13 : 1
      root.current.position.x = THREE.MathUtils.lerp(startX, 0, center)
      root.current.position.y = THREE.MathUtils.lerp(startY, -0.75, center) + Math.sin(t * 1.1) * 0.08 * (1 - open * 0.8)
      root.current.scale.setScalar(scale)
    }

    if (ribbon.current) {
      ribbon.current.scale.set(1 + loosen * 0.14, 1 + loosen * 0.06, 1 + loosen * 0.14)
      ribbon.current.position.y = loosen * 0.9
      ribbon.current.visible = loosen < 0.995
    }
    if (bow.current) {
      bow.current.position.y = loosen * 0.8
      bow.current.rotation.y = loosen * 1.6
      bow.current.rotation.z = loosen * 0.5
    }
    ribbonMat.opacity = 1 - smooth(range(p, 0.2, 0.38))

    if (lidPivot.current) {
      lidPivot.current.rotation.x = -open * 1.95
      lidPivot.current.position.y = LID_TOP + open * 0.12
    }

    glow.current = burst
    if (innerGlow.current) innerGlow.current.opacity = burst * 0.95
    if (beam.current) beam.current.opacity = burst * 0.28
    if (innerLight.current) innerLight.current.intensity = burst * 14

    const camY = THREE.MathUtils.lerp(1.5, 4.1, open) - approach * 0.6
    const camZ = THREE.MathUtils.lerp(isMobile ? 7.4 : 6.4, 4.3, open) - approach * 1.6
    camera.position.set(0, camY, camZ)
    lookTarget.set(0, THREE.MathUtils.lerp(0.2, 0.6, open) + approach * 0.4, 0)
    camera.lookAt(lookTarget)
  })

  return (
    <>
      <group ref={root}>
        <group ref={spin}>
          <RoundedBox args={[BASE_W, BASE_H, BASE_W]} radius={0.035} smoothness={4} position={[0, BASE_H / 2, 0]} material={burgundy} castShadow receiveShadow />

          <mesh position={[0, BASE_H + 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[BASE_W - 0.12, BASE_W - 0.12]} />
            <meshStandardMaterial color="#21070f" roughness={1} />
          </mesh>
          <mesh position={[0, BASE_H + 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[BASE_W - 0.16, BASE_W - 0.16]} />
            <meshBasicMaterial ref={innerGlow} color="#ffe6ad" transparent opacity={0} toneMapped={false} />
          </mesh>
          <mesh position={[0, BASE_H + 1.6, 0]}>
            <cylinderGeometry args={[1.25, 0.82, 3.2, 48, 1, true]} />
            <meshBasicMaterial
              ref={beam}
              color="#ffdf9e"
              alphaMap={fade}
              transparent
              opacity={0}
              side={THREE.DoubleSide}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              toneMapped={false}
            />
          </mesh>
          <pointLight ref={innerLight} position={[0, BASE_H + 0.5, 0]} color="#ffd89a" intensity={0} distance={7} decay={1.6} />

          <group ref={lidPivot} position={[0, LID_TOP, -LID_W / 2]}>
            <RoundedBox args={[LID_W, LID_H, LID_W]} radius={0.04} smoothness={4} position={[0, -LID_H / 2, LID_W / 2]} material={burgundy} castShadow receiveShadow />
            <mesh position={[0, -LID_H + 0.012, LID_W / 2]} material={goldTrim}>
              <boxGeometry args={[LID_W + 0.006, 0.022, LID_W + 0.006]} />
            </mesh>
          </group>

          <group ref={ribbon} position={[0, 0, 0]}>
            <mesh material={ribbonMat} position={[0, BASE_H / 2, 0]}>
              <boxGeometry args={[BASE_W + 0.016, BASE_H + 0.004, 0.3]} />
            </mesh>
            <mesh material={ribbonMat} position={[0, BASE_H / 2, 0]}>
              <boxGeometry args={[0.3, BASE_H + 0.004, BASE_W + 0.016]} />
            </mesh>
            <mesh material={ribbonMat} position={[0, LID_TOP - LID_H / 2, 0]}>
              <boxGeometry args={[LID_W + 0.016, LID_H + 0.016, 0.3]} />
            </mesh>
            <mesh material={ribbonMat} position={[0, LID_TOP - LID_H / 2, 0]}>
              <boxGeometry args={[0.3, LID_H + 0.016, LID_W + 0.016]} />
            </mesh>
            <group ref={bow}>
              <Bow material={ribbonMat} />
            </group>
          </group>

          <Particles count={particleCount} intensity={glow} />
        </group>
      </group>

      <ContactShadows position={[0, -0.78, 0]} opacity={0.55} scale={12} blur={2.6} far={3.5} resolution={isMobile ? 256 : 512} color="#14030a" />
    </>
  )
}

export default function GiftBoxScene({
  progress,
  active,
  onError,
}: {
  progress: MotionValue<number>
  active: boolean
  onError?: () => void
}) {
  const isSmall = typeof window !== 'undefined' && window.innerWidth < 768

  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={isSmall ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 1.5, 6.4], fov: 35 }}
      gl={{ antialias: !isSmall, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.05
        gl.domElement.addEventListener('webglcontextlost', () => onError?.(), { once: true })
      }}
      aria-hidden
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 6, 5]} intensity={2.4} color="#fff1dc" />
      <spotLight position={[-5, 4, -4]} angle={0.5} penumbra={1} intensity={30} color={GOLD} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.2} color="#fff4e2" position={[0, 5, -2]} rotation-x={Math.PI / 2} scale={[8, 4, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#ffe2b0" position={[-5, 1.5, 1]} rotation-y={Math.PI / 2} scale={[4, 3, 1]} />
        <Lightformer form="rect" intensity={1} color="#f5d2dc" position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[4, 3, 1]} />
        <Lightformer form="ring" intensity={1.2} color="#d6b77a" position={[0, 1, 6]} scale={3} />
      </Environment>
      <GiftBox progress={progress} particleCount={isSmall ? 90 : 260} />
    </Canvas>
  )
}

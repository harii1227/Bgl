import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, ContactShadows, Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

// Procedural corrugated side texture with optional BGL branding.
function useContainerTexture(base, stripe, label) {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 1024
    c.height = 412
    const g = c.getContext('2d')
    g.fillStyle = base
    g.fillRect(0, 0, c.width, c.height)
    for (let x = 0; x < c.width; x += 22) {
      const grad = g.createLinearGradient(x, 0, x + 22, 0)
      grad.addColorStop(0, 'rgba(0,0,0,0.22)')
      grad.addColorStop(0.5, 'rgba(255,255,255,0.10)')
      grad.addColorStop(1, 'rgba(0,0,0,0.22)')
      g.fillStyle = grad
      g.fillRect(x, 0, 22, c.height)
    }
    g.fillStyle = stripe
    g.fillRect(0, 0, c.width, 14)
    g.fillRect(0, c.height - 14, c.width, 14)
    if (label) {
      g.fillStyle = stripe
      g.font = '800 150px Sora, sans-serif'
      g.textBaseline = 'middle'
      g.fillText('BGL', 70, c.height / 2 - 10)
      g.font = '600 34px Sora, sans-serif'
      g.fillText('BLESSINGS GLOBAL LOGISTICS', 76, c.height / 2 + 90)
    }
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 8
    return t
  }, [base, stripe, label])
}

function Container({ position, rotation, base, stripe, label, scale = 1 }) {
  const side = useContainerTexture(base, stripe, label)
  const end = useContainerTexture(base, stripe, false)
  const mats = useMemo(() => {
    const m = (map) => new THREE.MeshStandardMaterial({ map, metalness: 0.35, roughness: 0.55 })
    const plain = new THREE.MeshStandardMaterial({ color: base, metalness: 0.35, roughness: 0.6 })
    return [m(end), m(end), plain, plain, m(side), m(side)]
  }, [side, end, base])
  return (
    <mesh position={position} rotation={rotation} scale={scale} material={mats} castShadow>
      <boxGeometry args={[2.5, 1, 1]} />
    </mesh>
  )
}

function Stack() {
  const ref = useRef()
  useFrame(({ clock, pointer }) => {
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, -0.55 + pointer.x * 0.35 + Math.sin(clock.elapsedTime * 0.3) * 0.08, 0.05)
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, 0.12 - pointer.y * 0.1, 0.05)
  })
  return (
    <group ref={ref}>
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.6}>
        <Container position={[0, -0.55, 0]} base="#0b1f3a" stripe="#c9a24b" label />
        <Container position={[0.25, 0.5, -0.05]} rotation={[0, 0.06, 0]} base="#c9a24b" stripe="#0b1f3a" label />
      </Float>
      <Float speed={2} rotationIntensity={0.4} floatIntensity={1.2}>
        <Container position={[-0.7, 1.65, 0.2]} rotation={[0.05, 0.5, -0.06]} base="#e9edf3" stripe="#0b1f3a" scale={0.7} />
      </Float>
    </group>
  )
}

export default function Containers({ className = '' }) {
  return (
    <div className={className}>
      <Canvas shadows camera={{ position: [0, 0.6, 6.5], fov: 38 }} dpr={[1, 2]} gl={{ alpha: true }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 5, 4]} intensity={2} castShadow />
        <Environment resolution={256}>
          <Lightformer intensity={2} position={[0, 4, 4]} scale={[8, 3, 1]} color="#ffffff" />
          <Lightformer intensity={1.5} position={[-5, 0, 2]} scale={[2, 6, 1]} color="#f1cf78" />
          <Lightformer intensity={1} position={[5, 1, -2]} scale={[3, 6, 1]} color="#3d6fb8" />
        </Environment>
        <Stack />
        <ContactShadows position={[0, -1.6, 0]} opacity={0.5} scale={8} blur={2.6} far={4} color="#000814" />
      </Canvas>
    </div>
  )
}

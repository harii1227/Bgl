import { useMemo, useRef, useLayoutEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Line, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import landPoints from '../data/landPoints.json'

const R = 2
const deg = Math.PI / 180

function toVec(lat, lng, r = R) {
  const phi = (90 - lat) * deg
  const theta = (lng + 180) * deg
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta))
}

const HUBS = {
  delhi: [28.61, 77.21],
  mumbai: [18.95, 72.95],
}
const DESTS = [
  { at: [25.2, 55.3], from: 'mumbai' }, // Dubai / Jebel Ali
  { at: [51.9, 4.5], from: 'mumbai' }, // Rotterdam
  { at: [53.5, 10.0], from: 'delhi' }, // Hamburg
  { at: [40.7, -74.0], from: 'delhi' }, // New York
  { at: [1.3, 103.8], from: 'mumbai' }, // Singapore
  { at: [31.2, 121.5], from: 'delhi' }, // Shanghai
  { at: [-29.9, 31.0], from: 'mumbai' }, // Durban
  { at: [-33.9, 151.2], from: 'delhi' }, // Sydney
  { at: [-4.0, 39.7], from: 'mumbai' }, // Mombasa
  { at: [35.7, 139.7], from: 'delhi' }, // Tokyo
  { at: [51.5, -0.1], from: 'delhi' }, // London
]

function makeArc(a, b) {
  const v1 = toVec(a[0], a[1])
  const v2 = toVec(b[0], b[1])
  const dist = v1.distanceTo(v2)
  const lift = R + dist * 0.35
  const c1 = v1.clone().lerp(v2, 0.25).normalize().multiplyScalar(lift)
  const c2 = v1.clone().lerp(v2, 0.75).normalize().multiplyScalar(lift)
  return new THREE.CubicBezierCurve3(v1, c1, c2, v2)
}

function Land() {
  const ref = useRef()
  const { count, matrices, colors } = useMemo(() => {
    const obj = new THREE.Object3D()
    const m = []
    const c = []
    const base = new THREE.Color('#7f9cc8')
    const gold = new THREE.Color('#f1cf78')
    for (const [lat, lng, india] of landPoints) {
      const p = toVec(lat, lng, R + 0.005)
      obj.position.copy(p)
      obj.lookAt(p.clone().multiplyScalar(2))
      obj.updateMatrix()
      m.push(obj.matrix.clone())
      c.push(india ? gold : base)
    }
    return { count: m.length, matrices: m, colors: c }
  }, [])

  useLayoutEffect(() => {
    matrices.forEach((mat, i) => {
      ref.current.setMatrixAt(i, mat)
      ref.current.setColorAt(i, colors[i])
    })
    ref.current.instanceMatrix.needsUpdate = true
    ref.current.instanceColor.needsUpdate = true
  }, [matrices, colors])

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <circleGeometry args={[0.016, 6]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  )
}

function Atmosphere() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        uniforms: { c: { value: new THREE.Color('#3d6fb8') } },
        vertexShader: `varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `uniform vec3 c; varying vec3 vN; void main(){ float i = pow(0.72 - dot(vN, vec3(0.0,0.0,1.0)), 3.0); gl_FragColor = vec4(c, 1.0) * i * 1.6; }`,
      }),
    [],
  )
  return (
    <mesh scale={1.18} material={material}>
      <sphereGeometry args={[R, 64, 64]} />
    </mesh>
  )
}

function Route({ curve, speed, offset }) {
  const lineRef = useRef()
  const dot = useRef()
  const points = useMemo(() => curve.getPoints(80), [curve])
  useFrame(({ clock }) => {
    const t = (clock.elapsedTime * speed + offset) % 1
    dot.current.position.copy(curve.getPoint(t))
    if (lineRef.current?.material) lineRef.current.material.dashOffset = -clock.elapsedTime * 0.25
  })
  return (
    <group>
      <Line points={points} color="#c9a24b" lineWidth={1} transparent opacity={0.35} />
      <Line
        ref={lineRef}
        points={points}
        color="#f5d98a"
        lineWidth={1.6}
        dashed
        dashSize={0.12}
        gapSize={0.22}
        transparent
        opacity={0.9}
      />
      <mesh ref={dot}>
        <sphereGeometry args={[0.03, 12, 12]} />
        <meshBasicMaterial color="#fff3cf" toneMapped={false} />
      </mesh>
    </group>
  )
}

function Marker({ lat, lng, big }) {
  const ring = useRef()
  const pos = useMemo(() => toVec(lat, lng, R + 0.01), [lat, lng])
  const look = useMemo(() => pos.clone().multiplyScalar(2), [pos])
  useLayoutEffect(() => ring.current.lookAt(look), [look])
  useFrame(({ clock }) => {
    const s = 1 + ((clock.elapsedTime * 0.8 + lat) % 1) * 2.2
    ring.current.scale.setScalar(s)
    ring.current.material.opacity = 1 - (s - 1) / 2.2
  })
  return (
    <group>
      <mesh position={pos}>
        <sphereGeometry args={[big ? 0.045 : 0.03, 16, 16]} />
        <meshBasicMaterial color={big ? '#ffe39a' : '#e9c46a'} toneMapped={false} />
      </mesh>
      <mesh ref={ring} position={pos}>
        <ringGeometry args={[0.04, 0.055, 32]} />
        <meshBasicMaterial color="#f1cf78" transparent side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
    </group>
  )
}

function Earth() {
  const outer = useRef()
  const inner = useRef()
  const base = -(77 + 90) * deg
  const routes = useMemo(
    () => DESTS.map((d, i) => ({ curve: makeArc(HUBS[d.from], d.at), speed: 0.08 + (i % 4) * 0.02, offset: i * 0.13 })),
    [],
  )

  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime
    inner.current.rotation.y = base + Math.sin(t * 0.12) * 0.45 - 0.35
    outer.current.rotation.x = THREE.MathUtils.lerp(outer.current.rotation.x, 0.38 - pointer.y * 0.15, 0.05)
    outer.current.rotation.z = THREE.MathUtils.lerp(outer.current.rotation.z, -0.12 + pointer.x * 0.08, 0.05)
  })

  return (
    <group ref={outer}>
      <group ref={inner}>
        <mesh>
          <sphereGeometry args={[R, 96, 96]} />
          <meshPhongMaterial color="#0d2547" emissive="#081a33" shininess={18} specular="#2b4d80" />
        </mesh>
        <Land />
        {routes.map((r, i) => (
          <Route key={i} {...r} />
        ))}
        <Marker lat={HUBS.delhi[0]} lng={HUBS.delhi[1]} big />
        <Marker lat={HUBS.mumbai[0]} lng={HUBS.mumbai[1]} big />
        {DESTS.map((d, i) => (
          <Marker key={i} lat={d.at[0]} lng={d.at[1]} />
        ))}
      </group>
      <Atmosphere />
    </group>
  )
}

export default function Globe({ className = '' }) {
  return (
    <div className={className}>
      <Canvas camera={{ position: [0, 0, 7.2], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[-4, 3, 5]} intensity={1.6} color="#ffe9b8" />
        <pointLight position={[5, -2, -3]} intensity={30} color="#3d6fb8" />
        <Earth />
        <Sparkles count={70} scale={[9, 7, 4]} size={2.2} speed={0.25} color="#e8c877" opacity={0.6} />
      </Canvas>
    </div>
  )
}

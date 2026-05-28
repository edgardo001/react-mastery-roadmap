import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, ContactShadows, Environment } from '@react-three/drei'

function FloatingShape({ position, color, shape, children }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)
  const phase = useRef(Math.random() * Math.PI * 2)

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime + phase.current
    meshRef.current.position.y = position[1] + Math.sin(t * 0.8) * 0.3
    meshRef.current.rotation.x = t * 0.3
    meshRef.current.rotation.z = t * 0.2
  })

  const ShapeGeom = {
    box: <boxGeometry args={[1, 1, 1]} />,
    sphere: <sphereGeometry args={[0.6, 32, 32]} />,
    torus: <torusGeometry args={[0.5, 0.2, 16, 48]} />,
    cone: <coneGeometry args={[0.5, 1, 16]} />,
    icos: <icosahedronGeometry args={[0.6]} />,
    ring: <ringGeometry args={[0.3, 0.6, 32]} />,
  }

  return (
    <mesh
      ref={meshRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.3 : 1}
      castShadow
    >
      {ShapeGeom[shape] || ShapeGeom.box}
      <meshStandardMaterial
        color={hovered ? '#fff' : color}
        metalness={hovered ? 0.8 : 0.2}
        roughness={hovered ? 0.2 : 0.5}
      />
      {children}
    </mesh>
  )
}

function OrbitGroup({ radius, speed, children }) {
  const groupRef = useRef()

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = state.clock.elapsedTime * speed
  })

  return <group ref={groupRef}>{children}</group>
}

function BounceShape({ position, color, delay = 0 }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime + delay
    meshRef.current.position.y = position[1] + Math.abs(Math.sin(t * 2)) * 0.5
    meshRef.current.rotation.y = t
  })

  return (
    <mesh
      ref={meshRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.2 : 1}
      castShadow
    >
      <dodecahedronGeometry args={[0.4]} />
      <meshStandardMaterial
        color={hovered ? '#fff' : color}
        metalness={0.3}
        roughness={0.4}
      />
    </mesh>
  )
}

function PulseShape({ position, color }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime
    const pulse = 1 + Math.sin(t * 3) * 0.15
    meshRef.current.scale.setScalar(pulse)
    meshRef.current.rotation.x = t * 0.5
    meshRef.current.rotation.y = t * 0.7
  })

  return (
    <mesh
      ref={meshRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      castShadow
    >
      <torusKnotGeometry args={[0.4, 0.15, 64, 16]} />
      <meshStandardMaterial
        color={hovered ? '#fff' : color}
        metalness={0.7}
        roughness={0.2}
      />
    </mesh>
  )
}

function ClickSequence() {
  const [active, setActive] = useState(false)
  const groupRef = useRef()
  const startTime = useRef(0)

  useFrame((state) => {
    if (!groupRef.current || !active) return
    const t = (state.clock.elapsedTime - startTime.current) / 2
    if (t > 1) {
      setActive(false)
      return
    }
    const ease = 1 - Math.pow(1 - t, 3)
    groupRef.current.position.y = 1.5 + ease * 2
    groupRef.current.rotation.x = ease * Math.PI * 2
    groupRef.current.rotation.z = ease * Math.PI
  })

  return (
    <group
      ref={groupRef}
      position={[0, 1.5, 0]}
      onClick={() => {
        if (active) return
        startTime.current = performance.now() / 1000
        setActive(true)
      }}
    >
      <mesh castShadow>
        <octahedronGeometry args={[0.5]} />
        <meshStandardMaterial
          color={active ? '#e74c3c' : '#6c5ce7'}
          metalness={0.6}
          roughness={0.3}
        />
      </mesh>
    </group>
  )
}

export default function AnimationPage() {
  return (
    <Canvas
      shadows
      camera={{ position: [5, 4, 6], fov: 50 }}
      style={{ background: '#111' }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 8, 5]} intensity={1.5} castShadow />
      <directionalLight position={[-3, 2, -4]} intensity={0.3} />

      <FloatingShape shape="box" position={[-3, 1, 0]} color="#6c5ce7" />
      <FloatingShape shape="torus" position={[3, 1, 0]} color="#fd79a8" />

      <OrbitGroup radius={2.5} speed={0.5}>
        <BounceShape position={[1.5, 0, 0]} color="#00b894" delay={0} />
        <BounceShape position={[-1.5, 0, 0]} color="#fdcb6e" delay={1} />
      </OrbitGroup>

      <PulseShape position={[0, 3, -2]} color="#e17055" />

      <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>

      <ClickSequence />
      <ContactShadows position={[0, -0.01, 0]} opacity={0.4} scale={10} blur={2.5} />
      <OrbitControls makeDefault />
      <Environment preset="city" />
    </Canvas>
  )
}

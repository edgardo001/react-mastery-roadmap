import { useRef, useMemo, useCallback, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

function createCircleTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 32
  canvas.height = 32
  const ctx = canvas.getContext('2d')
  const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(0.3, 'rgba(255,255,255,0.8)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 32, 32)
  return new THREE.CanvasTexture(canvas)
}

function Particles() {
  const pointsRef = useRef()
  const { pointer, viewport } = useThree()
  const [bursting, setBursting] = useState(false)
  const burstTime = useRef(0)
  const count = 5000

  const [positions, colors, velocities, origPositions] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const vel = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = Math.random() * 3
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.cos(phi)
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)

      const t = i / count
      col[i * 3] = 0.2 + t * 0.8
      col[i * 3 + 1] = 0.1 + (1 - t) * 0.6
      col[i * 3 + 2] = 0.6 + t * 0.4

      vel[i * 3] = (Math.random() - 0.5) * 2
      vel[i * 3 + 1] = (Math.random() - 0.5) * 2
      vel[i * 3 + 2] = (Math.random() - 0.5) * 2
    }
    return [pos, col, vel, new Float32Array(pos)]
  }, [])

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    const pos = pointsRef.current.geometry.attributes.position.array
    const elapsed = state.clock.elapsedTime

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      if (bursting) {
        const t = Math.min((elapsed - burstTime.current) / 1.5, 1)
        const ease = 1 - Math.pow(1 - t, 3)
        pos[i3] = origPositions[i3] + velocities[i3] * 5 * ease
        pos[i3 + 1] = origPositions[i3 + 1] + velocities[i3 + 1] * 5 * ease
        pos[i3 + 2] = origPositions[i3 + 2] + velocities[i3 + 2] * 5 * ease
        if (t >= 1) {
          pos[i3] = origPositions[i3]
          pos[i3 + 1] = origPositions[i3 + 1]
          pos[i3 + 2] = origPositions[i3 + 2]
          if (i === count - 1) setBursting(false)
        }
      } else {
        const rot = elapsed * 0.1
        const cos = Math.cos(rot)
        const sin = Math.sin(rot)
        const x = origPositions[i3]
        const z = origPositions[i3 + 2]
        pos[i3] = x * cos - z * sin
        pos[i3 + 2] = x * sin + z * cos
        pos[i3 + 1] = origPositions[i3 + 1] + Math.sin(elapsed * 0.5 + i * 0.01) * 0.1

        const mx = (pointer.x * viewport.width) / 2
        const my = (pointer.y * viewport.height) / 2
        const dx = pos[i3] - mx
        const dy = pos[i3 + 1] - my
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 1.5) {
          const force = ((1.5 - dist) / 1.5) * 0.5
          pos[i3] += (dx / dist) * force * delta * 10
          pos[i3 + 1] += (dy / dist) * force * delta * 10
        }
      }
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  const handleClick = useCallback(() => {
    if (bursting) return
    burstTime.current = performance.now() / 1000
    setBursting(true)
  }, [bursting])

  const texture = useMemo(() => createCircleTexture(), [])

  return (
    <points ref={pointsRef} onClick={handleClick}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.9}
        map={texture}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

export default function ParticlesPage() {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} style={{ background: '#0a0a0f' }}>
        <Particles />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
      <div className="instruction-hint">Haz clic en las partículas para explotar</div>
    </div>
  )
}

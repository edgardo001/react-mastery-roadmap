import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'

export default function Scene({ children, cameraPosition = [5, 5, 5], controls = true, ...props }) {
  return (
    <Canvas
      shadows
      camera={{ position: cameraPosition, fov: 50 }}
      style={{ background: '#111' }}
      {...props}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1.2}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight position={[-5, 3, -5]} intensity={0.3} />
        {children}
        {controls && <OrbitControls makeDefault />}
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  )
}

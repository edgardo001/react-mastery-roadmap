import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'

const geometries = {
  box: (args) => <boxGeometry args={[1, 1, 1]} />,
  sphere: (args) => <sphereGeometry args={[0.7, 32, 32]} />,
  torus: (args) => <torusGeometry args={[0.6, 0.25, 16, 48]} />,
  cone: (args) => <coneGeometry args={[0.7, 1.2, 24]} />,
  cylinder: (args) => <cylinderGeometry args={[0.6, 0.6, 1, 24]} />,
  icosahedron: (args) => <icosahedronGeometry args={[0.7]} />,
}

export default function GeometricObject({
  shape = 'box',
  color = '#6c5ce7',
  position = [0, 0, 0],
  scale = 1,
  rotation = [0, 0, 0],
  materialType = 'standard',
  wireframe = false,
  onClick,
  onHover,
  label,
  floatIntensity = 0.1,
  id,
}) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)
  const baseY = position[1]

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime
    meshRef.current.position.y = baseY + Math.sin(t * 1.5 + id) * floatIntensity
    meshRef.current.rotation.x = rotation[0] + Math.sin(t * 0.5 + id) * 0.05
    meshRef.current.rotation.y = rotation[1] + t * 0.2
  })

  const handlePointerOver = (e) => {
    e.stopPropagation()
    setHovered(true)
    onHover?.(true)
    document.body.style.cursor = 'pointer'
  }

  const handlePointerOut = (e) => {
    e.stopPropagation()
    setHovered(false)
    onHover?.(false)
    document.body.style.cursor = 'auto'
  }

  const geomFactory = geometries[shape]
  if (!geomFactory) return null

  const matProps = {
    color: hovered ? '#fff' : color,
    wireframe,
    roughness: materialType === 'metallic' ? 0.2 : materialType === 'matte' ? 0.9 : 0.4,
    metalness: materialType === 'metallic' ? 0.9 : materialType === 'matte' ? 0 : 0.1,
  }

  const s = hovered ? scale * 1.1 : scale

  return (
    <mesh
      ref={meshRef}
      position={position}
      scale={s}
      onClick={onClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      castShadow
    >
      {geomFactory()}
      {materialType === 'wireframe' ? (
        <meshStandardMaterial {...matProps} wireframe />
      ) : (
        <meshStandardMaterial {...matProps} />
      )}
    </mesh>
  )
}

import { useState } from 'react'
import Scene from '../components/Scene'
import GeometricObject from '../components/GeometricObject'
import { Html, ContactShadows } from '@react-three/drei'
import { useSelection } from '../lib/interactions'

const objects = [
  { id: 1, shape: 'box', color: '#6c5ce7', position: [-3, 0.5, 0], label: 'Cubo' },
  { id: 2, shape: 'sphere', color: '#00b894', position: [0, 0.5, 3], label: 'Esfera' },
  { id: 3, shape: 'torus', color: '#fd79a8', position: [3, 0.5, 0], label: 'Toro' },
  { id: 4, shape: 'cone', color: '#fdcb6e', position: [0, 0.5, -3], label: 'Cono' },
  { id: 5, shape: 'cylinder', color: '#e17055', position: [-2.1, 0.5, 2.1], label: 'Cilindro' },
  { id: 6, shape: 'icosahedron', color: '#0984e3', position: [2.1, 0.5, -2.1], label: 'Icosaedro' },
]

function ShowroomObjects() {
  const { selectedId, select } = useSelection()

  return (
    <>
      {objects.map((obj) => (
        <group key={obj.id}>
          <GeometricObject
            id={obj.id}
            shape={obj.shape}
            color={selectedId === obj.id ? '#fff' : obj.color}
            position={obj.position}
            materialType={selectedId === obj.id ? 'metallic' : 'standard'}
            onClick={(e) => {
              e.stopPropagation()
              select(selectedId === obj.id ? null : obj.id)
            }}
            label={obj.label}
          />
          <Html position={[obj.position[0], obj.position[1] + 1.2, obj.position[2]]} center>
            <div style={{
              color: selectedId === obj.id ? '#fff' : 'rgba(255,255,255,0.6)',
              fontSize: 12,
              fontWeight: selectedId === obj.id ? 700 : 400,
              background: selectedId === obj.id ? 'rgba(108,92,231,0.8)' : 'rgba(0,0,0,0.5)',
              padding: '2px 8px',
              borderRadius: 4,
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
              transition: 'all 0.2s',
            }}>
              {obj.label}
            </div>
          </Html>
        </group>
      ))}
    </>
  )
}

export default function ShowroomPage() {
  const { deselect } = useSelection()

  return (
    <Scene>
      <ShowroomObjects />
      <ContactShadows
        position={[0, -0.01, 0]}
        opacity={0.5}
        scale={12}
        blur={2}
        far={4}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} onClick={deselect}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial transparent opacity={0} />
      </mesh>
      <div className="instruction-hint">Haz clic en un objeto para seleccionarlo</div>
    </Scene>
  )
}

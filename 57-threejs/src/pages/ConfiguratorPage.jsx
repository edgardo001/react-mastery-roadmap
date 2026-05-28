import { useState, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, ContactShadows, Environment } from '@react-three/drei'
import GeometricObject from '../components/GeometricObject'
import { captureScreenshot } from '../lib/interactions'

const defaultConfig = {
  color1: '#6c5ce7',
  color2: '#00b894',
  materialType: 'standard',
  rotationSpeed: 1,
  scale: 1,
  shape: 'box',
}

export default function ConfiguratorPage() {
  const [config, setConfig] = useState(defaultConfig)

  const reset = () => setConfig(defaultConfig)
  useRef(null)

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Canvas
        shadows
        camera={{ position: [4, 3, 5], fov: 45 }}
        style={{ background: '#111' }}
        gl={{ preserveDrawingBuffer: true }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 8, 5]} intensity={1.5} castShadow />
        <directionalLight position={[-3, 2, -4]} intensity={0.3} />
        <GeometricObject
          id={0}
          shape={config.shape}
          color={config.color1}
          position={[0, 0.5, 0]}
          scale={config.scale}
          materialType={config.materialType}
          floatIntensity={0.15}
        />
        {config.shape !== 'sphere' && (
          <GeometricObject
            id={-1}
            shape="sphere"
            color={config.color2}
            position={[0, 0.2, 0]}
            scale={config.scale * 0.3}
            materialType="metallic"
            floatIntensity={0}
          />
        )}
        <ContactShadows position={[0, -0.01, 0]} opacity={0.4} scale={8} blur={2.5} />
        <OrbitControls makeDefault autoRotate autoRotateSpeed={config.rotationSpeed} />
        <Environment preset="city" />
      </Canvas>

      <div className="configurator-panel">
        <h3>Configurador 3D</h3>
        <label>
          <span>Color principal</span>
          <input
            type="color"
            value={config.color1}
            onChange={(e) => setConfig({ ...config, color1: e.target.value })}
          />
        </label>
        <label>
          <span>Color secundario</span>
          <input
            type="color"
            value={config.color2}
            onChange={(e) => setConfig({ ...config, color2: e.target.value })}
          />
        </label>
        <label>
          <span>Material</span>
          <select
            value={config.materialType}
            onChange={(e) => setConfig({ ...config, materialType: e.target.value })}
          >
            <option value="standard">Estándar</option>
            <option value="metallic">Metálico</option>
            <option value="matte">Mate</option>
            <option value="wireframe">Wireframe</option>
          </select>
        </label>
        <label>
          <span>Velocidad de rotación</span>
          <input
            type="range"
            min="0"
            max="10"
            step="0.1"
            value={config.rotationSpeed}
            onChange={(e) => setConfig({ ...config, rotationSpeed: parseFloat(e.target.value) })}
          />
        </label>
        <label>
          <span>Escala ({config.scale.toFixed(2)})</span>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.01"
            value={config.scale}
            onChange={(e) => setConfig({ ...config, scale: parseFloat(e.target.value) })}
          />
        </label>
        <label>
          <span>Forma</span>
          <select
            value={config.shape}
            onChange={(e) => setConfig({ ...config, shape: e.target.value })}
          >
            <option value="box">Cubo</option>
            <option value="sphere">Esfera</option>
            <option value="torus">Toro</option>
            <option value="icosahedron">Icosaedro</option>
          </select>
        </label>
        <div className="btn-row">
          <button className="btn-reset" onClick={reset}>Reset</button>
          <button className="btn-screenshot" onClick={captureScreenshot}>
            Capturar
          </button>
        </div>
      </div>
    </div>
  )
}

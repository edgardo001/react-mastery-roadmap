# 57 — Three.js y React Three Fiber

Gráficos 3D en React con Three.js y React Three Fiber (R3F).

## Contenido

1. [Fundamentos de Three.js](#1-fundamentos-de-threejs)
2. [React Three Fiber (R3F)](#2-react-three-fiber-r3f)
3. [Librería Drei](#3-librería-drei)
4. [Animaciones](#4-animaciones)
5. [Transformaciones 3D](#5-transformaciones-3d)
6. [Iluminación](#6-iluminación)
7. [Interacciones](#7-interacciones)
8. [Rendimiento](#8-rendimiento)
9. [Proyecto: Configurador 3D](#9-proyecto-configurador-3d)
10. [Ejercicios](#10-ejercicios)
11. [Ejecutar el proyecto](#11-ejecutar-el-proyecto)

---

## 1. Fundamentos de Three.js

Three.js es una librería JavaScript que abstrae WebGL para crear gráficos 3D en el navegador. Sus componentes esenciales:

### Escena (Scene)
Contenedor que alberga todos los objetos, luces y la cámara.

```js
const scene = new THREE.Scene()
```

### Cámara (Camera)
Define el punto de vista. La más común es `PerspectiveCamera`, que simula la perspectiva humana.

```js
const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000)
camera.position.set(5, 5, 5)
```

- **FOV (Field of View)**: ángulo de visión en grados (75 es típico)
- **Aspect ratio**: relación ancho/alto del viewport
- **Near/Far**: plano de recorte cercano y lejano

### Renderer
Procesa la escena desde la perspectiva de la cámara y la dibuja en un canvas.

```js
const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)
```

### Geometría (Geometry)
Define la forma del objeto. Three.js incluye muchas geometrías predefinidas.

| Geometría      | Constructor                          |
|----------------|--------------------------------------|
| Cubo           | `new THREE.BoxGeometry(1, 1, 1)`     |
| Esfera         | `new THREE.SphereGeometry(0.7, 32, 32)` |
| Toro           | `new THREE.TorusGeometry(0.6, 0.25, 16, 48)` |
| Cono           | `new THREE.ConeGeometry(0.7, 1.2, 24)` |
| Cilindro       | `new THREE.CylinderGeometry(0.6, 0.6, 1, 24)` |
| Icosaedro      | `new THREE.IcosahedronGeometry(0.7)` |
| Toro nudo      | `new THREE.TorusKnotGeometry(0.4, 0.15, 64, 16)` |
| Dodecaedro     | `new THREE.DodecahedronGeometry(0.4)` |
| Octaedro       | `new THREE.OctahedronGeometry(0.5)` |
| Anillo         | `new THREE.RingGeometry(0.3, 0.6, 32)` |

### Material
Define la apariencia superficial. Los más usados:

- **MeshStandardMaterial**: responde a luces, soporta metalness/roughness (PBR)
- **MeshPhongMaterial**: fotorrealista con specular highlights
- **MeshBasicMaterial**: no responde a luces, color sólido
- **PointsMaterial**: para sistemas de partículas

```js
const material = new THREE.MeshStandardMaterial({
  color: 0x6c5ce7,
  metalness: 0.5,
  roughness: 0.3,
})
```

### Mesh
Combinación de geometría + material. Es el objeto visible en la escena.

```js
const mesh = new THREE.Mesh(geometry, material)
mesh.position.set(0, 1, 0)
scene.add(mesh)
```

### Bucle de renderizado
Three.js necesita un bucle continuo para actualizar la escena.

```js
function animate() {
  requestAnimationFrame(animate)
  mesh.rotation.y += 0.01
  renderer.render(scene, camera)
}
animate()
```

---

## 2. React Three Fiber (R3F)

React Three Fiber es un **renderizador de React para Three.js**. Permite describir escenas 3D de forma **declarativa** usando componentes JSX.

### Canvas
El componente raíz de R3F. Crea automáticamente el renderer, la escena y la cámara.

```jsx
import { Canvas } from '@react-three/fiber'

function App() {
  return (
    <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
      <ambientLight intensity={0.4} />
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#6c5ce7" />
      </mesh>
    </Canvas>
  )
}
```

### Mesh como componente JSX
Cada componente Three.js se convierte en un elemento JSX. Las props se asignan directamente.

```jsx
<mesh position={[0, 1, 0]} rotation={[0, Math.PI / 4, 0]}>
  <sphereGeometry args={[0.7, 32, 32]} />
  <meshStandardMaterial color="#00b894" metalness={0.5} roughness={0.2} />
</mesh>
```

### useFrame
Hook que se ejecuta en cada fotograma del bucle de renderizado, similar al `requestAnimationFrame` de Three.js.

```jsx
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'

function RotatingBox() {
  const ref = useRef()
  useFrame((state, delta) => {
    ref.current.rotation.y += delta
  })
  return (
    <mesh ref={ref}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#6c5ce7" />
    </mesh>
  )
}
```

El callback recibe:
- `state`: objeto con `clock`, `camera`, `pointer`, `viewport`, etc.
- `delta`: tiempo transcurrido desde el último fotograma (segundos)

### useLoader
Carga texturas, modelos glTF y otros assets de forma asíncrona.

```jsx
import { useLoader } from '@react-three/fiber'
import { TextureLoader } from 'three'

const texture = useLoader(TextureLoader, '/textura.jpg')
// usar texture como map en un material
```

### Primitive
Para usar objetos Three.js que no tienen un componente JSX directo.

```jsx
import * as THREE from 'three'

const geometry = new THREE.BufferGeometry()
// ... configurar geometry

<primitive object={geometry} />
```

---

## 3. Librería Drei

Drei es una colección de utilidades y componentes para R3F que abstraen funcionalidad común de Three.js.

### OrbitControls
Control de cámara orbital: arrastrar para rotar, scroll para zoom.

```jsx
import { OrbitControls } from '@react-three/drei'

<Canvas>
  <OrbitControls makeDefault />
</Canvas>
```

Propiedades útiles: `autoRotate`, `autoRotateSpeed`, `enableZoom`, `target`, `minDistance`, `maxDistance`.

### Text
Renderiza texto 3D con geometría de texto.

```jsx
import { Text } from '@react-three/drei'

<Text position={[0, 2, 0]} fontSize={0.5} color="#fff">
  Hola Mundo
</Text>
```

### Html
Renderiza HTML plano dentro de la escena 3D. Útil para etiquetas, UI, tooltips.

```jsx
import { Html } from '@react-three/drei'

<Html position={[0, 1.5, 0]} center>
  <div style={{ color: 'white', background: 'rgba(0,0,0,0.5)', padding: '4px 8px', borderRadius: 4 }}>
    Etiqueta
  </div>
</Html>
```

### Environment
Añade iluminación basada en imágenes HDR (IBL). Mejora drásticamente el realismo.

```jsx
import { Environment } from '@react-three/drei'

<Environment preset="city" />
```

Presets disponibles: `sunset`, `dawn`, `night`, `warehouse`, `forest`, `apartment`, `studio`, `city`, `park`, `lobby`.

### ContactShadows
Sombras suaves y eficientes sin necesidad de luz direccional con shadow map.

```jsx
import { ContactShadows } from '@react-three/drei'

<ContactShadows position={[0, -0.01, 0]} opacity={0.5} scale={10} blur={2.5} />
```

### useSpring (animaciones)
Animaciones spring-physics desde drei (wrapper de react-spring).

```jsx
import { useSpring, animated } from '@react-three/drei'

function AnimatedBox() {
  const { scale } = useSpring({ scale: 1, from: { scale: 0 } })
  return (
    <animated.mesh scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#6c5ce7" />
    </animated.mesh>
  )
}
```

---

## 4. Animaciones

### useFrame (por fotograma)
Ideal para animaciones continuas: rotaciones, flotación, órbitas.

```jsx
useFrame(({ clock }) => {
  ref.current.position.y = Math.sin(clock.elapsedTime) * 0.5
  ref.current.rotation.x = clock.elapsedTime * 0.5
})
```

### Spring animations
Transiciones suaves con física spring. Útil para cambios de estado (hover, click).

```jsx
const { scale } = useSpring({
  scale: hovered ? 1.2 : 1,
  config: { mass: 1, tension: 280, friction: 20 },
})
```

### Transiciones con lerping
Interpolación lineal manual para transiciones controladas.

```jsx
useFrame((_, delta) => {
  current += (target - current) * Math.min(1, delta * 5) // lerp
})
```

### Animaciones secuenciales
Usando `useFrame` con temporizadores.

```jsx
const [active, setActive] = useState(false)
const startTime = useRef(0)

useFrame((state) => {
  if (!active) return
  const t = Math.min((state.clock.elapsedTime - startTime.current) / duracion, 1)
  // aplicar easing según t
  if (t >= 1) setActive(false)
})

// activar con onClick
<mesh onClick={() => { startTime.current = performance.now() / 1000; setActive(true) }}>
```

---

## 5. Transformaciones 3D

### Position
Ubicación del objeto en el espacio 3D (x, y, z).

```jsx
<mesh position={[2, 1.5, -3]} />
```

### Rotation
Rotación en radianes alrededor de cada eje (x, y, z).

```jsx
<mesh rotation={[Math.PI / 4, 0, 0]} />
```

### Scale
Escala uniforme o por eje.

```jsx
<mesh scale={1.5} />
<mesh scale={[1, 2, 1]} /> {/* estirado en Y */}
```

### Groups
Agrupa objetos para transformarlos como una unidad.

```jsx
<group position={[0, 1, 0]} rotation={[0, Math.PI / 4, 0]}>
  <mesh position={[1, 0, 0]}>...</mesh>
  <mesh position={[-1, 0, 0]}>...</mesh>
</group>
```

Los hijos heredan la transformación del grupo padre. Las rotaciones del grupo afectan a todos los hijos.

---

## 6. Iluminación

Three.js/R3F soporta varios tipos de luz:

### AmbientLight
Iluminación uniforme desde todas direcciones. No produce sombras.

```jsx
<ambientLight intensity={0.4} />
```

### DirectionalLight
Luz paralela (como el sol). Produce sombras nítidas.

```jsx
<directionalLight
  position={[10, 10, 5]}
  intensity={1.2}
  castShadow
  shadow-mapSize-width={1024}
  shadow-mapSize-height={1024}
/>
```

### PointLight
Luz desde un punto en todas direcciones (como una bombilla).

```jsx
<pointLight position={[0, 3, 0]} intensity={0.8} color="#ff6b6b" />
```

### SpotLight
Luz direccional con cono (como un foco).

```jsx
<spotLight position={[0, 5, 0]} angle={0.3} penumbra={0.5} intensity={1} castShadow />
```

---

## 7. Interacciones

### Raycasting (detección de clics)
R3F maneja el raycasting automáticamente. Los eventos se asignan directamente al mesh.

```jsx
<mesh
  onClick={(e) => console.log('click', e.object)}
  onPointerOver={() => setHovered(true)}
  onPointerOut={() => setHovered(false)}
  onPointerMove={(e) => console.log(e.point)}
>
```

### Eventos soportados
- `onClick`, `onContextMenu`, `onDoubleClick`
- `onPointerUp`, `onPointerDown`
- `onPointerOver`, `onPointerOut`
- `onPointerEnter`, `onPointerLeave`
- `onPointerMove`
- `onWheel`

### Estado hover
Cambiar apariencia al pasar el mouse.

```jsx
const [hovered, setHovered] = useState(false)

<mesh
  scale={hovered ? 1.1 : 1}
  onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer' }}
  onPointerOut={(e) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'auto' }}
>
```

### Drag (arrastrar)
Se puede implementar con `onPointerDown`, `onPointerMove`, `onPointerUp` o usar la librería `@react-three/drei` con el componente `DragControls`.

```jsx
import { DragControls } from '@react-three/drei'
```

---

## 8. Rendimiento

### Instancing
Renderiza miles de objetos con una sola llamada de dibujo. Usar `InstancedMesh`.

### LOD (Level of Detail)
Carga diferentes versiones de un modelo según la distancia a la cámara.

```jsx
import { LOD } from '@react-three/drei'

<LOD distance={[5, 20]}>
  <mesh> {/* versión detallada */} </mesh>
  <mesh> {/* versión simplificada */} </mesh>
</LOD>
```

### React.memo
Evita re-renderizados innecesarios en componentes 3D.

```jsx
export default React.memo(GeometricObject)
```

### useMemo para geometrías y materiales
Evita recrear geometrías y materiales en cada render.

```jsx
const geometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), [])
```

### Tips de rendimiento
- Limitar el número de luces con sombras
- Usar `ContactShadows` en vez de shadow maps cuando sea posible
- Preferir `PointsMaterial` para sistemas de partículas
- Reducir el tamaño de los shadow maps (512-1024)
- Usar `performance.now()` para mediciones

---

## 9. Proyecto: Configurador 3D

El proyecto incluye un **configurador de producto interactivo** en `src/pages/ConfiguratorPage.jsx`. Permite personalizar un objeto 3D en tiempo real:

- **Color principal y secundario**: selectores de color HTML
- **Tipo de material**: estándar, metálico, mate, wireframe
- **Velocidad de rotación**: el objeto rota automáticamente
- **Escala**: de 0.5× a 2×
- **Forma**: cubo, esfera, toro, icosaedro
- **Botón Reset**: vuelve a la configuración inicial
- **Captura de pantalla**: descarga el canvas como PNG

Usa `zustand` para el estado global de selección y `leva` (opcionalmente) para paneles de control.

---

## 10. Ejercicios

### Ejercicio 1: Escena personalizada
Crea una nueva ruta `/scene-custom` con una escena que tenga 3 objetos diferentes, cada uno con su propia animación (rotar, flotar, pulsar). Añade OrbitControls y Environment.

### Ejercicio 2: Selector de materiales mejorado
En el configurador, añade controles para `metalness`, `roughness` y `opacity` usando sliders. El material debe actualizarse en tiempo real.

### Ejercicio 3: Sistema de partículas con formas
Modifica la página de partículas para que cada partícula sea un pequeño icosaedro en lugar de un punto. Usa `InstancedMesh` para mantener el rendimiento.

### Ejercicio 4: Galería 3D clickeable
En el Showroom, haz que al hacer clic en un objeto se abra un modal HTML (superpuesto) con información detallada: nombre, color, tipo de geometría, número de vértices.

### Ejercicio 5: Animación de órbita planetaria
Crea una escena con un "sol" central que rota lentamente y 3 "planetas" que orbitan a diferentes velocidades y distancias. Cada planeta debe tener su propia rotación.

---

## 11. Ejecutar el proyecto

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Previsualizar build
npm run preview
```

### Estructura del proyecto

```
57-threejs/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── lib/
│   │   └── interactions.js
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Scene.jsx
│   │   ├── GeometricObject.jsx
│   │   └── MaterialSelector.jsx
│   └── pages/
│       ├── ShowroomPage.jsx
│       ├── ConfiguratorPage.jsx
│       ├── ParticlesPage.jsx
│       └── AnimationPage.jsx
```

### Dependencias principales

| Paquete | Versión | Propósito |
|---------|---------|-----------|
| `three` | ^0.170.0 | Motor 3D WebGL |
| `@react-three/fiber` | ^8.17.0 | Renderizador React para Three.js |
| `@react-three/drei` | ^9.114.0 | Utilidades y componentes para R3F |
| `@react-three/postprocessing` | ^2.16.0 | Efectos post-procesado |
| `react-router-dom` | ^7.0.0 | Enrutamiento |
| `zustand` | ^5.0.0 | Estado global |
| `leva` | ^0.9.0 | Paneles de control GUI |

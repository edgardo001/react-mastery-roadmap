# 28 — Framer Motion (Animaciones)

Framer Motion es la librería de animaciones más popular para React. Aprenderás a crear animaciones declarativas, transiciones, gestos, scroll animations y layout animations.

## Conceptos Clave

```bash
npm install framer-motion
```

### motion components
```jsx
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Animado al montar
</motion.div>
```

### Gestos (hover, tap, drag)
```jsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  drag="x"
  dragConstraints={{ left: -100, right: 100 }}
>
  Arrástrame
</motion.button>
```

### Variants
```jsx
const variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
};

<motion.div variants={variants} initial="hidden" animate="visible" />
```

### AnimatePresence (entrada/salida)
```jsx
import { AnimatePresence, motion } from 'framer-motion';

<AnimatePresence>
  {isVisible && (
    <motion.div
      initial={{ height: 0 }}
      animate={{ height: 'auto' }}
      exit={{ height: 0 }}
    >
      Contenido expandible
    </motion.div>
  )}
</AnimatePresence>
```

### Scroll animations
```jsx
import { useInView } from 'framer-motion';

const ref = useRef(null);
const isInView = useInView(ref, { once: true });

<motion.div
  ref={ref}
  initial={{ opacity: 0, y: 50 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
/>
```

## ▶️ Cómo ejecutar

```bash
cd 28-framer-motion
npm install
npm run dev
```

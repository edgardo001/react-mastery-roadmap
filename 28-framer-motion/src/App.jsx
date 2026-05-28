import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const fadeInUp = { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 } };
const stagger = { animate: { transition: { staggerChildren: 0.1 } } };

const cards = [
  { id: 1, title: 'Animaciones declarativas', color: '#6366f1' },
  { id: 2, title: 'Gestos y drag', color: '#8b5cf6' },
  { id: 3, title: 'Layout animations', color: '#a855f7' },
  { id: 4, title: 'AnimatePresence', color: '#d946ef' },
];

const items = ['Prime React', 'Framer Motion', 'Tailwind CSS', 'TypeScript', 'Next.js'];

const App = () => {
  const [visible, setVisible] = useState(true);
  const [layoutMode, setLayoutMode] = useState(false);

  return (
    <>
      <section>
        <h1>🎬 Framer Motion</h1>

        <div className="card" style={{ marginBottom: '2rem' }}>
          <h2>1. Fade-in Cards (initial / animate)</h2>
          <div className="row">
            {cards.map(c => (
              <motion.div
                key={c.id}
                className="card"
                style={{ background: c.color, flex: 1, minWidth: 160 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: c.id * 0.15 }}
              >
                <strong>{c.title}</strong>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="card" style={{ marginBottom: '2rem' }}>
          <h2>2. Hover / Tap Buttons</h2>
          <div className="row">
            <motion.button
              className="toggle-btn"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              Hover & Tap
            </motion.button>
            <motion.button
              className="toggle-btn"
              style={{ background: '#8b5cf6' }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
            >
              Gírame
            </motion.button>
            <motion.button
              className="toggle-btn"
              style={{ background: '#ec4899' }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ borderRadius: '50%' }}
            >
              Círculo
            </motion.button>
          </div>
        </div>

        <div className="card" style={{ marginBottom: '2rem' }}>
          <h2>3. Draggable Box</h2>
          <div className="drag-zone">
            <motion.div
              className="box"
              style={{ background: '#6366f1', cursor: 'grab' }}
              drag
              dragConstraints={{ left: -100, right: 100, top: -50, bottom: 50 }}
              whileDrag={{ scale: 1.1, cursor: 'grabbing' }}
            >
              Arrástrame
            </motion.div>
          </div>
        </div>

        <div className="card" style={{ marginBottom: '2rem' }}>
          <h2>4. AnimatePresence (Toggle)</h2>
          <button className="toggle-btn" onClick={() => setVisible(v => !v)}>
            {visible ? 'Ocultar' : 'Mostrar'}
          </button>
          <div style={{ marginTop: '1rem' }}>
            <AnimatePresence>
              {visible && (
                <motion.div
                  className="box"
                  style={{ background: '#a855f7' }}
                  initial={{ opacity: 0, scale: 0, rotate: -180 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0, rotate: 180 }}
                  transition={{ duration: 0.4 }}
                >
                  ¡Aparezco!
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="card" style={{ marginBottom: '2rem' }}>
          <h2>5. Variants — Staggered List</h2>
          <motion.div variants={stagger} initial="initial" animate="animate">
            {items.map((item, i) => (
              <motion.div
                key={item}
                className="list-item"
                variants={fadeInUp}
                transition={{ duration: 0.4 }}
                whileHover={{ scale: 1.02, background: '#3b3b6b' }}
              >
                {i + 1}. {item}
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="card" style={{ marginBottom: '2rem' }}>
          <h2>6. Scroll Animation (useInView)</h2>
          <motion.div
            className="list-item"
            style={{ textAlign: 'center', padding: '2rem' }}
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            👋 Aparezco cuando entro en el viewport
          </motion.div>
          <motion.div
            className="list-item"
            style={{ textAlign: 'center', padding: '2rem', marginTop: '0.5rem' }}
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            🚀 Solo una vez gracias a viewport: once
          </motion.div>
        </div>

        <div className="card">
          <h2>7. Layout Animation</h2>
          <button className="toggle-btn" onClick={() => setLayoutMode(m => !m)}>
            {layoutMode ? 'Vista Lista' : 'Vista Grid'}
          </button>
          <div
            style={{
              display: 'flex',
              flexDirection: layoutMode ? 'row' : 'column',
              gap: '0.5rem',
              marginTop: '1rem',
            }}
          >
            <AnimatePresence>
              {['Rojo', 'Azul', 'Verde'].map((color, i) => (
                <motion.div
                  key={color}
                  layout
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="list-item"
                  style={{
                    background: ['#ef4444', '#3b82f6', '#22c55e'][i],
                    flex: 1,
                  }}
                >
                  {color}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
};

export default App;

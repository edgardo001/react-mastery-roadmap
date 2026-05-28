import { useState, useEffect, useRef, useCallback } from 'react';
import { MousePointer, Info } from 'lucide-react';

const DEMO_USERS = [
  { id: 1, name: 'Ana', color: '#ef4444' },
  { id: 2, name: 'Carlos', color: '#10b981' },
  { id: 3, name: 'María', color: '#f59e0b' },
  { id: 4, name: 'Pedro', color: '#8b5cf6' },
];

function getRandomPosition(boundary) {
  return {
    x: Math.random() * boundary.width * 0.8 + boundary.width * 0.1,
    y: Math.random() * boundary.height * 0.8 + boundary.height * 0.1,
  };
}

export default function CursorDemoPage() {
  const boardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [remoteCursors, setRemoteCursors] = useState({});
  const [awarenessState, setAwarenessState] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!boardRef.current) return;
      const rect = boardRef.current.getBoundingClientRect();
      const boundary = { width: rect.width, height: rect.height };

      setRemoteCursors((prev) => {
        const next = { ...prev };
        DEMO_USERS.forEach((user) => {
          const current = next[user.id];
          const target = current?.target || getRandomPosition(boundary);

          if (
            current &&
            Math.abs(current.x - target.x) < 5 &&
            Math.abs(current.y - target.y) < 5
          ) {
            next[user.id] = {
              ...current,
              target: getRandomPosition(boundary),
              target: getRandomPosition(boundary),
            };
          } else if (current) {
            next[user.id] = {
              ...current,
              x: current.x + (target.x - current.x) * 0.1,
              y: current.y + (target.y - current.y) * 0.1,
            };
          } else {
            const pos = getRandomPosition(boundary);
            next[user.id] = {
              x: pos.x,
              y: pos.y,
              target: getRandomPosition(boundary),
            };
          }
        });
        return next;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = useCallback((e) => {
    const rect = boardRef.current?.getBoundingClientRect();
    if (rect) {
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  }, []);

  const handleShowAwareness = () => {
    const state = {
      'tú (local)': {
        user: { name: 'Tú', color: '#6366f1' },
        cursor: { x: mousePos.x, y: mousePos.y },
      },
      ...Object.fromEntries(
        DEMO_USERS.map((u) => [
          u.name,
          {
            user: { name: u.name, color: u.color },
            cursor: remoteCursors[u.id]
              ? { x: remoteCursors[u.id].x, y: remoteCursors[u.id].y }
              : null,
          },
        ])
      ),
    };
    setAwarenessState(JSON.stringify(state, null, 2));
  };

  return (
    <div className="demo-page">
      <div className="demo-header">
        <h2>Demo de Cursores Remotos</h2>
        <p className="demo-subtitle">
          Visualización del protocolo de <strong>awareness</strong> de Y.js.
          Los cursores simulados muestran cómo se comparte la posición del
          cursor entre usuarios.
        </p>
      </div>

      <div className="demo-layout">
        <div
          ref={boardRef}
          className="demo-board"
          onMouseMove={handleMouseMove}
        >
          <div className="board-grid" />
          <div className="board-label">Mueve tu mouse aquí</div>

          <div
            className="demo-cursor local-cursor"
            style={{
              left: mousePos.x,
              top: mousePos.y,
            }}
          >
            <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
              <path
                d="M2 1L14 13H8.5L7 19L5 13H2L2 1Z"
                fill="#6366f1"
                stroke="white"
                strokeWidth="0.5"
              />
            </svg>
            <span className="cursor-label" style={{ backgroundColor: '#6366f1' }}>
              Tú
            </span>
          </div>

          {DEMO_USERS.map((user) => {
            const cursor = remoteCursors[user.id];
            if (!cursor) return null;
            return (
              <div
                key={user.id}
                className="demo-cursor"
                style={{
                  left: cursor.x,
                  top: cursor.y,
                }}
              >
                <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
                  <path
                    d="M2 1L14 13H8.5L7 19L5 13H2L2 1Z"
                    fill={user.color}
                    stroke="white"
                    strokeWidth="0.5"
                  />
                </svg>
                <span
                  className="cursor-label"
                  style={{ backgroundColor: user.color }}
                >
                  {user.name}
                </span>
              </div>
            );
          })}
        </div>

        <div className="demo-sidebar">
          <div className="demo-info-card">
            <Info size={16} />
            <h3>¿Qué es Awareness?</h3>
            <p>
              Awareness es el protocolo de Y.js que comparte información
              efímera entre usuarios: posición del cursor, selección de texto,
              nombre y color. No persiste en el documento — solo está activa
              mientras el usuario está conectado.
            </p>
          </div>

          <div className="demo-users-card">
            <h3>Usuarios simulados</h3>
            {DEMO_USERS.map((user) => (
              <div key={user.id} className="demo-user-item">
                <div
                  className="user-avatar small"
                  style={{ backgroundColor: user.color }}
                >
                  {user.name.charAt(0)}
                </div>
                <span>{user.name}</span>
                <span className="status-dot online" />
              </div>
            ))}
            <div className="demo-user-item local">
              <div
                className="user-avatar small"
                style={{ backgroundColor: '#6366f1' }}
              >
                T
              </div>
              <span>Tú (local)</span>
              <span className="status-dot online" />
            </div>
          </div>

          <button className="btn btn-secondary" onClick={handleShowAwareness}>
            <MousePointer size={14} /> Mostrar estado Awareness
          </button>

          {awarenessState && (
            <pre className="awareness-json">{awarenessState}</pre>
          )}
        </div>
      </div>
    </div>
  );
}

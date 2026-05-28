import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  LogIn,
  Users,
  GitBranch,
  Share2,
  Cpu,
  Undo2,
} from 'lucide-react';

const COLORS = [
  '#6366f1', '#ef4444', '#10b981', '#f59e0b',
  '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16',
];

export default function HomePage() {
  const navigate = useNavigate();
  const [roomInput, setRoomInput] = useState('');
  const [userName, setUserName] = useState(
    () => localStorage.getItem('collab-username') || 'Usuario'
  );
  const [userColor, setUserColor] = useState(
    () => localStorage.getItem('collab-color') || COLORS[0]
  );

  const saveUser = (name, color) => {
    localStorage.setItem('collab-username', name);
    localStorage.setItem('collab-color', color);
  };

  const handleCreateRoom = () => {
    saveUser(userName, userColor);
    const roomId = roomInput.trim() || Math.random().toString(36).substring(2, 10);
    navigate(`/editor/${roomId}`);
  };

  const handleJoinRoom = () => {
    if (!roomInput.trim()) return;
    saveUser(userName, userColor);
    navigate(`/editor/${roomInput.trim()}`);
  };

  return (
    <div className="home-page">
      <div className="hero">
        <h1>
          Colaboración en <span className="gradient-text">Tiempo Real</span>
        </h1>
        <p className="hero-subtitle">
          Editor colaborativo impulsado por CRDTs y Y.js — edita documentos con
          múltiples usuarios simultáneamente sin conflictos.
        </p>
      </div>

      <div className="concepts-grid">
        <div className="concept-card">
          <GitBranch size={24} />
          <h3>CRDTs</h3>
          <p>
            Los Conflict-Free Replicated Data Types permiten que múltiples
            usuarios editen el mismo documento sin un servidor central de
            autoridad. Cada cambio converge automáticamente.
          </p>
        </div>
        <div className="concept-card">
          <Share2 size={24} />
          <h3>Y.js</h3>
          <p>
            Librería CRDT de alto rendimiento. Proporciona Y.Text, Y.Array,
            Y.Map y Y.XmlFragment para estructuras de datos colaborativas.
          </p>
        </div>
        <div className="concept-card">
          <Users size={24} />
          <h3>Awareness</h3>
          <p>
            El protocolo de awareness comparte cursores, selecciones y estado
            del usuario en tiempo real para una experiencia colaborativa
            completa.
          </p>
        </div>
        <div className="concept-card">
          <Cpu size={24} />
          <h3>OT vs CRDT</h3>
          <p>
            A diferencia de OT (Operational Transformation), los CRDTs no
            requieren un servidor secuenciador ni ordenamiento global. Cada
            réplica aplica operaciones localmente y converge.
          </p>
        </div>
        <div className="concept-card">
          <Undo2 size={24} />
          <h3>Undo/Redo</h3>
          <p>
            Y.UndoManager maneja deshacer/rehacer correctamente en entornos
            colaborativos, incluso cuando múltiples usuarios editan
            simultáneamente.
          </p>
        </div>
      </div>

      <div className="room-section">
        <h2>Conectar a una Sala</h2>

        <div className="user-config">
          <div className="form-group">
            <label>Tu nombre</label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Tu nombre"
            />
          </div>
          <div className="form-group">
            <label>Color de cursor</label>
            <div className="color-picker">
              {COLORS.map((c) => (
                <button
                  key={c}
                  className={`color-swatch ${userColor === c ? 'selected' : ''}`}
                  style={{ backgroundColor: c }}
                  onClick={() => setUserColor(c)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="room-input-group">
          <input
            type="text"
            value={roomInput}
            onChange={(e) => setRoomInput(e.target.value)}
            placeholder="Nombre de la sala (ej: mi-proyecto)"
            className="room-input"
          />
          <div className="room-actions">
            <button className="btn btn-primary" onClick={handleCreateRoom}>
              <Plus size={16} /> Crear Sala
            </button>
            <button
              className="btn btn-secondary"
              onClick={handleJoinRoom}
              disabled={!roomInput.trim()}
            >
              <LogIn size={16} /> Unirse
            </button>
          </div>
        </div>

        <p className="room-hint">
          También puedes compartir el enlace directamente:{' '}
          <code>/editor/tu-sala</code>
        </p>
      </div>
    </div>
  );
}

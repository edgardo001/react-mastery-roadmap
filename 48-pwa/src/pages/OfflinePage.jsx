import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllNotes } from '../lib/db';

export default function OfflinePage() {
  const [noteCount, setNoteCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    getAllNotes().then((notes) => setNoteCount(notes.length));
  }, []);

  const handleRetry = () => {
    if (navigator.onLine) {
      navigate('/');
    } else {
      window.location.reload();
    }
  };

  return (
    <div className="page offline-page">
      <div className="offline-content">
        <div className="offline-icon">📡</div>
        <h1>Sin conexión</h1>
        <p>No tienes conexión a Internet.</p>

        <div className="offline-stats">
          <div className="stat-card">
            <span className="stat-number">{noteCount}</span>
            <span className="stat-label">notas disponibles offline</span>
          </div>
        </div>

        <div className="offline-info">
          <h3>¿Qué funciona offline?</h3>
          <ul>
            <li>✓ Ver y editar notas existentes</li>
            <li>✓ Crear nuevas notas</li>
            <li>✓ Eliminar notas</li>
            <li>✓ La app se ve completa (CSS, icons)</li>
          </ul>
        </div>

        <button className="btn btn-primary" onClick={handleRetry}>
          Reintentar conexión
        </button>
      </div>
    </div>
  );
}

import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllNotes, deleteNote } from '../lib/db';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export default function NotesListPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { isOnline } = useOnlineStatus();

  const loadNotes = useCallback(async () => {
    setLoading(true);
    const data = await getAllNotes();
    setNotes(data);
    setLoading(false);
  }, []);

  useEffect(() => { loadNotes(); }, [loadNotes]);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('¿Eliminar esta nota?')) return;
    await deleteNote(id);
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const formatDate = (iso) => {
    return new Date(iso).toLocaleDateString('es-ES', {
      day: 'numeric', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  return (
    <div className="page notes-list-page">
      <div className="page-header">
        <h1>Mis Notas</h1>
        <span className={`status-indicator ${isOnline ? 'online' : 'offline'}`}>
          {isOnline ? 'En línea' : 'Sin conexión'}
        </span>
      </div>

      {loading ? (
        <div className="loading">Cargando notas...</div>
      ) : notes.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h2>No hay notas</h2>
          <p>Crea tu primera nota para empezar</p>
        </div>
      ) : (
        <div className="notes-grid">
          {notes.map((note) => (
            <div
              key={note.id}
              className="note-card"
              onClick={() => navigate(`/notes/${note.id}`)}
            >
              <div className="note-card-header">
                <h3>{note.title || 'Sin título'}</h3>
                {!note.synced && <span className="sync-badge">Pendiente</span>}
              </div>
              <p className="note-card-preview">
                {note.content?.substring(0, 120) || 'Sin contenido'}
              </p>
              <div className="note-card-footer">
                <span className="note-date">{formatDate(note.updatedAt)}</span>
                <button
                  className="btn-delete"
                  onClick={(e) => handleDelete(note.id, e)}
                  title="Eliminar nota"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        className="fab"
        onClick={() => navigate('/notes/new')}
        title="Nueva nota"
      >
        +
      </button>
    </div>
  );
}

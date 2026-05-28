import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getNote, addNote, updateNote } from '../lib/db';

export default function NoteEditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = id === 'new';
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [synced, setSynced] = useState(true);
  const [saving, setSaving] = useState(false);
  const debounceRef = useRef(null);

  useEffect(() => {
    if (!isNew && id) {
      getNote(Number(id)).then((note) => {
        if (note) {
          setTitle(note.title);
          setContent(note.content);
          setSynced(note.synced);
        } else {
          navigate('/');
        }
      });
    }
  }, [id, isNew, navigate]);

  const save = useCallback(async (t, c) => {
    setSaving(true);
    if (isNew) {
      const newId = await addNote({ title: t, content: c });
      navigate(`/notes/${newId}`, { replace: true });
    } else {
      await updateNote(Number(id), { title: t, content: c });
    }
    setSynced(false);
    setSaving(false);
  }, [isNew, id, navigate]);

  const handleChange = (field, value) => {
    if (field === 'title') setTitle(value);
    if (field === 'content') setContent(value);
    setSynced(false);

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      const t = field === 'title' ? value : title;
      const c = field === 'content' ? value : content;
      if (isNew) return;
      updateNote(Number(id), { title: t, content: c }).then(() => setSynced(true));
    }, 800);
  };

  const handleSave = () => {
    save(title, content);
  };

  return (
    <div className="page note-editor-page">
      <div className="editor-header">
        <button className="btn btn-back" onClick={() => navigate('/')}>
          ← Volver
        </button>
        <div className="editor-status">
          {saving ? (
            <span className="saving">Guardando...</span>
          ) : synced ? (
            <span className="synced">✓ Guardado</span>
          ) : (
            <span className="unsynced">Sin guardar</span>
          )}
        </div>
      </div>

      <div className="editor-form">
        <input
          type="text"
          className="editor-title"
          placeholder="Título de la nota"
          value={title}
          onChange={(e) => handleChange('title', e.target.value)}
        />
        <textarea
          className="editor-content"
          placeholder="Escribe tu nota aquí..."
          value={content}
          onChange={(e) => handleChange('content', e.target.value)}
          rows={12}
        />
        <button className="btn btn-primary btn-save" onClick={handleSave}>
          {isNew ? 'Crear nota' : 'Guardar cambios'}
        </button>
      </div>
    </div>
  );
}

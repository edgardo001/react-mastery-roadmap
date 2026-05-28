import { useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import {
  Undo2,
  Redo2,
  Copy,
  ArrowLeft,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { useCollab } from '../hooks/useCollab';
import CursorOverlay from '../components/CursorOverlay';
import UserList from '../components/UserList';

const WELCOME_MD = `# Bienvenido al Editor Colaborativo

Este documento se sincroniza en **tiempo real** con todos los usuarios conectados.

## Características

- **Markdown en vivo**: Escribe en el panel izquierdo, previsualiza a la derecha
- **Cursores remotos**: Ve dónde están editando otros usuarios
- **Sin conflictos**: CRDTs aseguran que todos los cambios converjan

Escribe algo para empezar...
`;

export default function EditorPage() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const editorRef = useRef(null);

  const userName = localStorage.getItem('collab-username') || 'Usuario';
  const userColor = localStorage.getItem('collab-color') || '#6366f1';

  const { connected, users, text, setText, provider } = useCollab(roomId, {
    name: userName,
    color: userColor,
  });

  const localUser = users.find((u) => u.isLocal);

  const handleEditorChange = useCallback(
    (e) => {
      setText(e.target.value);

      if (provider && editorRef.current) {
        const rect = editorRef.current.getBoundingClientRect();
        const cursorPos = e.target.selectionStart;
        const lineHeight = 20;
        const charWidth = 8;
        const lines = e.target.value.substring(0, cursorPos).split('\n');
        const lineNum = lines.length - 1;
        const colNum = lines[lines.length - 1].length;

        provider.awareness.setLocalStateField('cursor', {
          x: rect.left + colNum * charWidth,
          y: rect.top + lineNum * lineHeight,
          line: lineNum,
          col: colNum,
        });
      }
    },
    [setText, provider]
  );

  const handleCopyLink = () => {
    const url = `${window.location.origin}/editor/${roomId}`;
    navigator.clipboard.writeText(url);
  };

  const content = text || WELCOME_MD;

  return (
    <div className="editor-page">
      <div className="editor-toolbar">
        <button className="btn btn-ghost" onClick={() => navigate('/')}>
          <ArrowLeft size={16} /> Salir
        </button>
        <div className="toolbar-center">
          <span className="room-badge">Sala: {roomId}</span>
          <button className="btn btn-ghost" onClick={handleCopyLink}>
            <Copy size={14} /> Copiar enlace
          </button>
        </div>
        <div className="toolbar-right">
          <div className="connection-status">
            {connected ? (
              <>
                <Wifi size={14} className="status-icon connected" />
                <span>Conectado</span>
              </>
            ) : (
              <>
                <WifiOff size={14} className="status-icon disconnected" />
                <span>Desconectado</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="editor-layout">
        <div className="editor-main">
          <div className="editor-pane" ref={editorRef}>
            <div className="pane-header">Markdown</div>
            <textarea
              className="editor-textarea"
              value={content}
              onChange={handleEditorChange}
              placeholder="Escribe aquí tu Markdown..."
              spellCheck={false}
            />
            <CursorOverlay users={users} editorRef={editorRef} />
          </div>
          <div className="preview-pane">
            <div className="pane-header">Vista Previa</div>
            <div className="preview-content">
              <ReactMarkdown>{content}</ReactMarkdown>
            </div>
          </div>
        </div>
        <aside className="editor-sidebar">
          <UserList users={users} />
        </aside>
      </div>
    </div>
  );
}

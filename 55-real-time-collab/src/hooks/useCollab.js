import { useState, useEffect, useRef } from 'react';
import { createRoom, destroyRoom } from '../lib/collab';
import { useYjsText } from './useYjsText';

export function useCollab(roomId, user) {
  const [connected, setConnected] = useState(false);
  const [users, setUsers] = useState([]);
  const collabRef = useRef(null);

  useEffect(() => {
    if (!roomId) return;

    const collab = createRoom(roomId, user);
    collabRef.current = collab;
    const { provider } = collab;

    const handleStatus = (event) => {
      setConnected(event.status === 'connected');
    };

    provider.on('status', handleStatus);

    const handleAwarenessChange = () => {
      const states = Array.from(provider.awareness.getStates().entries());
      const mapped = states.map(([clientId, state]) => ({
        clientId,
        name: state.user?.name || 'Anonymous',
        color: state.user?.color || '#6366f1',
        cursor: state.cursor || null,
        isLocal: clientId === provider.awareness.clientID,
      }));
      setUsers(mapped);
    };

    provider.awareness.on('change', handleAwarenessChange);
    handleAwarenessChange();

    return () => {
      provider.awareness.off('change', handleAwarenessChange);
      provider.off('status', handleStatus);
      destroyRoom(collab.doc);
      collabRef.current = null;
    };
  }, [roomId, user?.name, user?.color]);

  const yText = collabRef.current?.yText || null;
  const provider = collabRef.current?.provider || null;
  const [text, setText] = useYjsText(yText);

  return {
    doc: collabRef.current?.doc || null,
    provider,
    yText,
    connected,
    users,
    text,
    setText,
  };
}

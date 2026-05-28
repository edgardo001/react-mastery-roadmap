import * as Y from 'yjs';
import { WebsocketProvider } from 'y-websocket';

const WEBSOCKET_URL = 'ws://localhost:1234';

export function createRoom(roomId, user = { name: 'Anonymous', color: '#6366f1' }) {
  const doc = new Y.Doc();

  const provider = new WebsocketProvider(WEBSOCKET_URL, roomId, doc, {
    connect: true,
  });

  provider.awareness.setLocalStateField('user', {
    name: user.name,
    color: user.color,
  });

  const yText = doc.getText('content');
  const yComments = doc.getArray('comments');

  return { doc, provider, yText, yComments };
}

export function destroyRoom(doc) {
  if (!doc) return;
  doc.destroy();
}

export function getContent(doc) {
  if (!doc) return '';
  const yText = doc.getText('content');
  return yText.toString();
}

export function getAwareness(doc) {
  if (!doc) return [];
  return Array.from(doc.awarenessStates?.entries() || []);
}

import { WebSocketServer } from 'ws';
import { setupPing, setPersistence } from 'y-websocket/bin/utils.js';
import * as Y from 'yjs';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '..', '.y-leveldb');

let levelPersistence = null;

try {
  const { LeveldbPersistence } = await import('y-leveldb');
  levelPersistence = new LeveldbPersistence(DATA_DIR);
  setPersistence({
    provider: levelPersistence,
    bindState: async (docName, ydoc) => {
      const persistedYdoc = await levelPersistence.getYDoc(docName);
      const newUpdates = Y.encodeStateAsUpdate(ydoc);
      levelPersistence.storeUpdate(docName, newUpdates);
      Y.applyUpdate(ydoc, Y.encodeStateAsUpdate(persistedYdoc));
      ydoc.on('update', (update) => {
        levelPersistence.storeUpdate(docName, update);
      });
    },
    writeState: async (docName, ydoc) => {},
  });
  console.log(`Persistencia activada: ${DATA_DIR}`);
} catch (err) {
  console.log('y-leveldb no disponible, ejecutando sin persistencia:', err.message);
}

const PORT = process.env.PORT || 1234;
const wss = new WebSocketServer({ port: PORT });

setupPing(wss);

wss.on('connection', (ws, req) => {
  const clientIp = req.socket.remoteAddress;
  console.log(`Cliente conectado: ${clientIp}`);

  ws.on('close', () => {
    console.log(`Cliente desconectado: ${clientIp}`);
  });

  ws.on('error', (err) => {
    console.error(`Error de conexión: ${err.message}`);
  });
});

console.log(`Servidor WebSocket Y.js iniciado en puerto ${PORT}`);
console.log('Esperando conexiones...');

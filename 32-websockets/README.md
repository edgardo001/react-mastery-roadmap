# 32 — WebSockets / Tiempo Real con Socket.io

Las apps modernas necesitan comunicación en tiempo real: chats, notificaciones, dashboards en vivo. Socket.io es la librería más usada para WebSockets con fallback automático. Aprenderás a crear un chat en tiempo real con React + Socket.io + Express.

## Conceptos Clave

### Servidor con Express + Socket.io
```bash
npm install express socket.io
```

```js
import { Server } from 'socket.io';
import express from 'express';
import { createServer } from 'http';

const app = express();
const server = createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

io.on('connection', (socket) => {
  console.log('Usuario conectado:', socket.id);

  socket.on('message', (data) => {
    io.emit('message', { userId: socket.id, text: data });
  });

  socket.on('disconnect', () => {
    console.log('Usuario desconectado:', socket.id);
  });
});

server.listen(3001);
```

### Cliente React
```bash
npm install socket.io-client
```

```jsx
import { io } from 'socket.io-client';
import { useState, useEffect } from 'react';

const socket = io('http://localhost:3001');

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    socket.on('message', (msg) => {
      setMessages(prev => [...prev, msg]);
    });
    return () => socket.off('message');
  }, []);

  const send = () => {
    socket.emit('message', input);
    setInput('');
  };

  return (
    <div>
      {messages.map((msg, i) => (
        <p key={i}><strong>{msg.userId}:</strong> {msg.text}</p>
      ))}
      <input value={input} onChange={e => setInput(e.target.value)} />
      <button onClick={send}>Enviar</button>
    </div>
  );
};
```

### Eventos clave
| Evento | Descripción |
|--------|-------------|
| `connection` | Cliente se conecta |
| `disconnect` | Cliente se desconecta |
| `socket.emit('event', data)` | Cliente envía |
| `socket.on('event', cb)` | Cliente recibe |
| `io.emit('event', data)` | Servidor envía a todos |
| `socket.broadcast.emit` | Servidor envía a todos menos al emisor |

## ▶️ Cómo ejecutar

```bash
cd 32-websockets
npm install
npm run dev          # Frontend :5173
npm run server      # Backend :3001 (segunda terminal)
```

Abre http://localhost:5173 en dos pestañas para probar el chat en tiempo real.

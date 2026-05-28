import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';

const app = express();
const server = createServer(app);
const io = new Server(server, { cors: { origin: process.env.VITE_CLIENT_URL || 'http://localhost:5173' } });

io.on('connection', (socket) => {
  console.log('Usuario conectado:', socket.id);

  socket.on('message', (text) => {
    const msg = { id: Date.now(), userId: socket.id.slice(0, 4), text, timestamp: new Date().toLocaleTimeString() };
    io.emit('message', msg);
  });

  socket.on('typing', () => {
    socket.broadcast.emit('typing', socket.id.slice(0, 4));
  });

  socket.on('disconnect', () => {
    console.log('Usuario desconectado:', socket.id);
    io.emit('userLeft', socket.id.slice(0, 4));
  });
});

server.listen(3001, () => console.log('Servidor Socket.io en :3001'));

import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '.env') });

const app = express();
const PORT = process.env.PORT || 3001;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(cors());
app.use(express.json());
app.use(express.static(path.resolve(__dirname, '../dist')));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), uptime: process.uptime() });
});

const mockUsers = [
  { id: 1, name: 'Ana García', email: 'ana@example.com', role: 'admin' },
  { id: 2, name: 'Luis Martínez', email: 'luis@example.com', role: 'editor' },
  { id: 3, name: 'Sofía López', email: 'sofia@example.com', role: 'viewer' },
  { id: 4, name: 'Carlos Pérez', email: 'carlos@example.com', role: 'editor' },
  { id: 5, name: 'Elena Sánchez', email: 'elena@example.com', role: 'admin' },
];

app.get('/api/users', (_req, res) => {
  res.json({ users: mockUsers, total: mockUsers.length });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email y contraseña requeridos' });
  }
  res.json({
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mock-token',
    user: { email, name: email.split('@')[0] },
    message: 'Login exitoso',
  });
});

app.get('*', (_req, res) => {
  res.sendFile(path.resolve(__dirname, '../dist/index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor Express corriendo en http://localhost:${PORT}`);
});

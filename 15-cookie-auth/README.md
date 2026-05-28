# Cookie Auth — Autenticación con Cookies HttpOnly

Las cookies HttpOnly son la alternativa más segura a localStorage para almacenar tokens, ya que el JavaScript del navegador no puede leerlas, eliminando el riesgo de XSS. Aprenderás a configurar cookies seguras con httpOnly, secure y sameSite, implementar refresh de cookies, y entender las diferencias con el enfoque de localStorage JWT.

Alternativa a JWT con almacenamiento en `localStorage`. Las cookies `HttpOnly` son más seguras contra XSS porque el JavaScript del cliente **no puede leerlas**.

## Ventajas vs localStorage JWT

| Característica | Cookies HttpOnly | localStorage JWT |
|---------------|-----------------|------------------|
| Protección XSS | ✅ Total (JS no accede) | ❌ Vulnerable |
| Protección CSRF | ⚠️ Requiere SameSite/CSRF token | ✅ Inmune |
| Envío automático | ✅ Se envía sola en cada request | ❌ Hay que adjuntar manualmente |
| Persistencia | ✅ Configurable (expiración) | ✅ Manual |
| API REST desde frontend | ✅ Sin configuración extra | ❌ Requiere interceptor |

## Cómo funciona

```mermaid
flowchart LR
  A[Login] --> B[Server valida credenciales]
  B --> C[Server crea cookie HttpOnly]
  C --> D[Navegador guarda cookie automáticamente]
  D --> E[Cada request envía cookie automática]
  E --> F[Server valida cookie en cada request]
```

## Configuración del Servidor (Express)

```js
import express from 'express';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';

const app = express();
app.use(cookieParser());
app.use(express.json());

// Login — crea cookie
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  // Validar credenciales contra BD...

  const token = jwt.sign(
    { userId: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.cookie('auth_token', token, {
    httpOnly: true,        // ❌ JS no puede leerla
    secure: true,          // ✅ Solo HTTPS
    sameSite: 'strict',    // ✅ Protección CSRF
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 días
    path: '/',
  });

  res.json({ message: 'Login exitoso', user: { email: user.email, name: user.name } });
});
```

## Logout — eliminar cookie

```js
app.post('/api/auth/logout', (req, res) => {
  res.clearCookie('auth_token', {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    path: '/',
  });
  res.json({ message: 'Sesión cerrada' });
});
```

## Middleware de autenticación

```js
const authenticate = (req, res, next) => {
  const token = req.cookies.auth_token;

  if (!token) {
    return res.status(401).json({ message: 'No autenticado' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.clearCookie('auth_token');
    return res.status(401).json({ message: 'Token inválido o expirado' });
  }
};

// Uso en rutas protegidas
app.get('/api/me', authenticate, (req, res) => {
  res.json({ user: req.user });
});

app.get('/api/users', authenticate, (req, res) => {
  // datos protegidos...
});
```

## Refresh de cookie (renovación silenciosa)

```js
app.get('/api/auth/refresh', authenticate, (req, res) => {
  const newToken = jwt.sign(
    { userId: req.user.userId, email: req.user.email, role: req.user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.cookie('auth_token', newToken, {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  });

  res.json({ message: 'Cookie renovada' });
});
```

## Frontend — Cómo consumir

```jsx
import api from '../lib/axios';

// No necesitas adjuntar ningún token ✨
// La cookie se envía sola en cada request

const login = async (email, password) => {
  const { data } = await api.post('/auth/login', { email, password });
  return data.user; // el token va en la cookie
};

const getProfile = async () => {
  const { data } = await api.get('/me');
  return data.user;
};

const logout = async () => {
  await api.post('/auth/logout');
};
```

## axios sin configuración extra

```jsx
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true, // ✅ importante: envía cookies cross-origin
});
```

## Detectar sesión al cargar la app

```jsx
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/me')
      .then(res => setUser(res.data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
```

## Consideraciones de seguridad

1. **`httpOnly: true`** — El JS del navegador **no puede leer ni modificar la cookie**
2. **`secure: true`** — Solo se envía por HTTPS (en desarrollo local puedes omitirlo)
3. **`sameSite: 'strict'`** — No se envía en requests desde otros sitios (protección CSRF)
4. **`sameSite: 'lax'`** — Permite navegación desde enlaces externos (GET), bloquea POST
5. Para máxima seguridad, combina con **CSRF token** en formularios críticos

## Cuándo usar cookies vs localStorage

| Usa Cookies HttpOnly | Usa localStorage JWT |
|---------------------|---------------------|
| App con backend propio | API de terceros |
| Seguridad es prioridad | Necesitas compartir token entre tabs/dominios |
| SSR/Next.js | Mobile app embebida en WebView |
| No necesitas leer el token en JS | Necesitas el payload del token en cliente |

## Proyecto

Convierte el login JWT de localStorage a cookies HttpOnly:
1. Crea el servidor Express con rutas de login/logout/me usando cookies
2. Configura el frontend para usar `withCredentials: true`
3. Implementa el interceptor para renovar la cookie antes de que expire
4. Agrega detección de sesión al cargar la app

## Ejercicios

1. Implementa refresh silencioso: renueva la cookie cuando falten 2 días para expirar
2. Agrega CSRF token para mutaciones (POST/PUT/DELETE)
3. Implementa multi-sesión (varias cookies para diferentes cuentas)
4. Agrega middleware de rate limiting en login para prevenir brute force

## ▶️ Cómo ejecutar

```bash
cd 15-cookie-auth
npm install
npm run dev
```

Abre http://localhost:5173 en tu navegador.
Simula autenticación por cookie. Como no hay backend real, el estado se maneja simulado en el contexto.

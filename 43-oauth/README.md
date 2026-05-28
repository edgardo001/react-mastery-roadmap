# 43 - OAuth 2.0 y Autenticación Social con React

## ¿Qué es OAuth 2.0?

OAuth 2.0 es un protocolo de autorización que permite a aplicaciones obtener acceso limitado a recursos de un usuario sin exponer sus credenciales. Es el estándar de la industria para la autenticación y autorización delegada.

### Flujo de Authorization Code

El flujo más seguro y recomendado para aplicaciones web:

```
1. Usuario → "Iniciar sesión con Google"
2. App → Redirige a Google (auth server)
3. Usuario → Ingresa credenciales en Google
4. Google → Redirige a la app con un código de autorización
5. App → Intercambia código por tokens (access + refresh + id)
6. App → Usa el access token para llamar APIs
```

### PKCE (Proof Key for Code Exchange)

Extensión de seguridad para el flujo Authorization Code, **obligatorio** en SPAs:

- La app genera un `code_verifier` (string aleatorio)
- Deriva un `code_challenge` (hash SHA-256 del verifier)
- Envía el challenge al autorizar
- Envía el verifier al canjear el código

Esto evita ataques de interceptación del código de autorización.

### Implícito vs Explícito

| Característica | Implícito (deprecated) | Authorization Code + PKCE |
|---|---|---|
| Tokens devueltos | En la URL (#fragment) | Por backend (código canjeado) |
| Refresh token | No soportado | Soportado |
| Seguridad | Baja (token en URL) | Alta |
| Estado | Deprecated desde OAuth 2.1 | Recomendado |

## Proveedores de Social Login

### Google
- Endpoint: `https://accounts.google.com/o/oauth2/v2/auth`
- Conexión Auth0: `google-oauth2`
- Scopes comunes: `openid profile email`

### GitHub
- Endpoint: `https://github.com/login/oauth/authorize`
- Conexión Auth0: `github`
- Scopes: `read:user user:email`

### Microsoft
- Endpoint: `https://login.microsoftonline.com/{tenant}/oauth2/v2.0/authorize`
- Conexión Auth0: `windowslive` o `microsoft`
- Scopes: `openid profile email User.Read`

### Facebook
- Endpoint: `https://www.facebook.com/v12.0/dialog/oauth`
- Conexión Auth0: `facebook`
- Scopes: `public_profile email`

## Auth0 vs Implementación Propia

| Aspecto | Auth0 | Custom OAuth |
|---|---|---|
| Tiempo de setup | Minutos | Semanas |
| Mantenimiento | Zero (SaaS) | Total |
| Seguridad | Auditoría constante | Responsabilidad propia |
| Social providers | 30+ pre-integrados | Cada uno manual |
| MFA | Incluido | Desarrollar aparte |
| Costo | Freemium / Pago | Infraestructura propia |

## Token Management

### Access Token
- Duración corta (15-60 min)
- Se envía en header `Authorization: Bearer <token>`
- Contiene scopes y permisos

### Refresh Token
- Duración larga (días/meses)
- Se usa para obtener nuevos access tokens
- Debe almacenarse seguro (httpOnly cookie o memoria)

### ID Token (JWT)
- Contiene información del usuario autenticado
- Formato JWT firmado
- Claims estándar: `sub`, `name`, `email`, `picture`

## Consideraciones de Seguridad

### State Parameter
- Valor aleatorio único por solicitud
- Previene ataques CSRF
- Se verifica al recibir el callback

### Nonce
- Asociado al ID Token
- Previene ataques de replay
- Único por sesión de autenticación

### Redirect URIs
- **Siempre** en lista blanca del lado del servidor
- Usar HTTPS en producción
- No aceptar comodines en producción
- Validar URI completa, no solo dominio

## Código: Auth0 React SDK

### Configuración Básica

```jsx
// main.jsx
import { Auth0Provider } from '@auth0/auth0-react';

createRoot(document.getElementById('root')).render(
  <Auth0Provider
    domain={import.meta.env.VITE_AUTH0_DOMAIN}
    clientId={import.meta.env.VITE_AUTH0_CLIENT_ID}
    authorizationParams={{
      redirect_uri: window.location.origin,
      audience: import.meta.env.VITE_AUTH0_AUDIENCE,
    }}
  >
    <App />
  </Auth0Provider>
);
```

### Login con Proveedor Social

```jsx
const { loginWithRedirect } = useAuth0();

// Google
loginWithRedirect({ authorizationParams: { connection: 'google-oauth2' } });

// GitHub
loginWithRedirect({ authorizationParams: { connection: 'github' } });

// Microsoft
loginWithRedirect({ authorizationParams: { connection: 'microsoft' } });
```

### Obtener Token

```jsx
const { getAccessTokenSilently } = useAuth0();
const token = await getAccessTokenSilently();
```

### Proteger Rutas

```jsx
<Route
  path="/profile"
  element={
    <ProtectedRoute>
      <ProfilePage />
    </ProtectedRoute>
  }
/>
```

## Código: Custom OAuth PKCE Flow

### Code Verifier & Challenge

```js
function base64URLEncode(buffer) {
  return btoa(String.fromCharCode(...new Uint8Array(buffer)))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function generateCodeVerifier() {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return base64URLEncode(array);
}

async function generateCodeChallenge(verifier) {
  const encoder = new TextEncoder();
  const data = encoder.encode(verifier);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return base64URLEncode(digest);
}
```

### Authorization Request

```js
const params = new URLSearchParams({
  response_type: 'code',
  client_id: CLIENT_ID,
  redirect_uri: REDIRECT_URI,
  code_challenge: challenge,
  code_challenge_method: 'S256',
  state: state,
  scope: 'openid profile email'
});

window.location.href = `${AUTH_URL}?${params}`;
```

## Proyecto: App con Auth0, Múltiples Social Providers y Rutas Protegidas

Este proyecto implementa una aplicación React completa con:

- **Autenticación Auth0** con configuración desde variables de entorno
- **Múltiples proveedores** (Google, GitHub, Microsoft, Email/Password)
- **Rutas protegidas** con redirección automática al login
- **Roles y permisos** (sección admin basada en roles del JWT)
- **Profile page** mostrando información del usuario y claims del ID Token
- **Dashboard** con simulación de llamadas a API usando el access token
- **Navbar** adaptativo según estado de autenticación

Para ejecutar:

```bash
# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales de Auth0

# Iniciar servidor de desarrollo
npm run dev
```

### Configuración en Auth0 Dashboard

1. Crear cuenta en [auth0.com](https://auth0.com)
2. Crear aplicación "Single Page Application"
3. En Settings: añadir `http://localhost:5173` a:
   - Allowed Callback URLs
   - Allowed Logout URLs
   - Allowed Web Origins
4. Habilitar conexiones sociales:
   - Google, GitHub, Microsoft, Database (Username-Password-Authentication)
5. Crear regla para agregar roles:
   ```js
   function addRoles(user, context, callback) {
     user.app_metadata = user.app_metadata || {};
     const roles = ['user'];
     if (user.email === 'admin@example.com') roles.push('admin');
     user.app_metadata.roles = roles;
     context.idToken['https://app/roles'] = roles;
     context.accessToken['https://app/roles'] = roles;
     callback(null, user, context);
   }
   ```

## Ejercicios Prácticos

### Ejercicio 1: Configurar Auth0
Crear una cuenta en Auth0, configurar una SPA, habilitar conexiones sociales (Google y GitHub) y configurar las URIs de callback.

### Ejercicio 2: Implementar Login Personalizado
Modificar `LoginPage.jsx` para agregar el proveedor de Facebook y personalizar los botones con logos reales de cada proveedor.

### Ejercicio 3: Roles Dinámicos
Extender el sistema de roles para que se lean desde una API externa (ej: Airtable, Supabase) en lugar de una regla estática de Auth0.

### Ejercicio 4: Token Refresh Manual
Implementar un botón en el Dashboard que fuerce el refresh del access token y muestre el nuevo token en pantalla.

### Ejercicio 5: Multi-Tenant
Modificar la aplicación para soportar múltiples tenants. El tenant se selecciona en el login y afecta la configuración de Auth0 (domain, clientId) y el estilo visual.

## Cómo Ejecutar

```bash
# 1. Clonar o navegar al proyecto
cd 43-oauth

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar con tus valores de Auth0

# 4. Iniciar desarrollo
npm run dev

# 5. Abrir http://localhost:5173
```

# 🔒 45 - Seguridad Web (OWASP, CSP, XSS, CSRF, HTTPS)

Módulo interactivo de seguridad web para aplicaciones React enterprise. Aprende a identificar, prevenir y mitigar las vulnerabilidades más críticas del OWASP Top 10 mediante demostraciones prácticas, ejemplos de código y un dashboard de seguridad.

## 📋 Tabla de Contenidos

- [OWASP Top 10 (Frontend)](#owasp-top-10-frontend)
- [XSS — Cross-Site Scripting](#xss--cross-site-scripting)
- [CSRF — Cross-Site Request Forgery](#csrf--cross-site-request-forgery)
- [CSP — Content Security Policy](#csp--content-security-policy)
- [HTTPS y HSTS](#https-y-hsts)
- [Clickjacking](#clickjacking)
- [Secure Headers Checklist](#secure-headers-checklist)
- [Dependency Vulnerabilities](#dependency-vulnerabilities)
- [Environment Variables y Secrets](#environment-variables-y-secrets)
- [Proyecto: Security Dashboard](#proyecto-security-dashboard)
- [Ejercicios Prácticos](#ejercicios-prácticos)
- [Cómo ejecutar](#cómo-ejecutar)

---

## OWASP Top 10 (Frontend)

El **OWASP Top 10** es una lista actualizada de los riesgos de seguridad más críticos en aplicaciones web. Como desarrollador frontend, los siguientes items son especialmente relevantes:

| ID | Categoría | Relevancia Frontend |
|---|---|---|
| **A01** | Broken Access Control | Rutas protegidas, UI condicional por roles |
| **A02** | Cryptographic Failures | HTTPS, no almacenar secrets en localStorage |
| **A03** | Injection | XSS, SQLi, NoSQLi — sanitizar inputs |
| **A04** | Insecure Design | Rate limiting, validación server-side |
| **A05** | Security Misconfiguration | Headers faltantes, CORS mal configurado |
| **A06** | Vulnerable Components | npm audit, Dependabot, Snyk |
| **A07** | Identification & Auth Failures | JWT, session management, MFA |
| **A08** | Data Integrity Failures | Subresource Integrity (SRI), firmas |
| **A09** | Security Logging & Monitoring | Logging de eventos de seguridad |
| **A10** | SSRF | Validar URLs server-side |

## XSS — Cross-Site Scripting

XSS permite a atacantes inyectar scripts maliciosos en páginas web visitadas por otros usuarios.

### Tipos

**Reflejado:** El payload viaja en la URL/request y se refleja en la respuesta inmediata.
```
https://ejemplo.com/buscar?q=<script>alert(1)</script>
```

**Almacenado:** El payload se persiste (comentario, perfil, foro) y se ejecuta cuando otros usuarios lo visualizan.

**DOM-based:** La vulnerabilidad existe en JS del cliente, no en el servidor. Usa `location.hash`, `document.URL`, etc.

### Cómo protege React

React **escapa automáticamente** todo el contenido renderizado con JSX:

```jsx
// ✅ SEGURO — React escapa el string
function Comment({ text }) {
  return <div>{text}</div>
}

// ❌ PELIGROSO — evita esto con datos de usuario
function Comment({ html }) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />
}
```

### Sanitización

Usa **DOMPurify** para limpiar HTML:

```jsx
import DOMPurify from 'dompurify'

const clean = DOMPurify.sanitize(userInput, {
  ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a']
})
```

O **sanitize-html** para control más fino:

```jsx
import sanitizeHtml from 'sanitize-html'

const clean = sanitizeHtml(userInput, {
  allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img']),
  allowedAttributes: { img: ['src'] }
})
```

## CSRF — Cross-Site Request Forgery

CSRF engaña al navegador de una víctima autenticada para ejecutar acciones no deseadas.

### Medidas de prevención

**SameSite Cookies (recomendado):**
```
Set-Cookie: session=abc123; SameSite=Lax; HttpOnly; Secure
```

- `Strict` — no envía cookie en ninguna solicitud cross-site
- `Lax` (default) — envía en navegación top-level GET
- `None` — envía siempre (requiere Secure)

**CSRF Tokens:**
```jsx
// Generación
const token = crypto.randomUUID()

// Validación (server-side)
if (token !== req.headers['x-csrf-token']) {
  return res.status(403).json({ error: 'CSRF detected' })
}
```

**Double Submit Cookie:** Enviar token en cookie y header; el servidor verifica que coincidan.

**Custom Headers:** Solo peticiones con `X-Requested-With: XMLHttpRequest`.

## CSP — Content Security Policy

CSP es una capa de seguridad que indica al navegador qué recursos puede cargar. Se configura mediante cabeceras HTTP.

### Directivas principales

| Directiva | Controla | Ejemplo |
|---|---|---|
| `default-src` | Fallback para todas | `'self'` |
| `script-src` | Scripts JS | `'self' 'strict-dynamic'` |
| `style-src` | Estilos CSS | `'self' 'unsafe-inline'` |
| `img-src` | Imágenes | `'self' data: https:` |
| `connect-src` | fetch, XHR, WS | `'self' https://api.example.com` |
| `frame-ancestors` | iframes (clickjacking) | `'none'` |
| `form-action` | Destinos de formularios | `'self'` |
| `base-uri` | Etiqueta `<base>` | `'self'` |
| `object-src` | Plugins (Flash) | `'none'` |

### Strict CSP (recomendado)

Usa **nonces** en lugar de listas blancas:

```
Content-Security-Policy:
  script-src 'nonce-{random}' 'strict-dynamic';
  object-src 'none';
  base-uri 'none';
```

### Reportes

Configura `report-uri` o `report-to` para recibir reportes de violaciones:

```
Content-Security-Policy: ...; report-uri /csp-report
```

## HTTPS y HSTS

### HTTPS

- Siempre usa HTTPS en producción
- Redirige HTTP → HTTPS a nivel de servidor
- Usa Let's Encrypt para certificados gratuitos
- Configura HTTP/2 o HTTP/3 para mejor rendimiento

### HSTS (Strict-Transport-Security)

```
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
```

- `max-age`: segundos que el navegador recordará usar HTTPS
- `includeSubDomains`: aplica a todos los subdominios
- `preload`: incluye en lista hardcodeada de navegadores

**⚠️ Precaución:** Una vez configurado, no podrás volver a HTTP hasta que expire `max-age`.

## Clickjacking

El atacante incrusta tu sitio en un iframe y engaña al usuario para que haga clic en elementos invisibles.

### Prevención

**X-Frame-Options:**
```
X-Frame-Options: DENY
```
- `DENY` — no se puede mostrar en ningún iframe
- `SAMEORIGIN` — solo iframes del mismo origen

**CSP frame-ancestors (más moderno):**
```
Content-Security-Policy: frame-ancestors 'none';
```
- `'none'` — denegado
- `'self'` — solo mismo origen
- `https://example.com` — orígenes específicos

## Secure Headers Checklist

| Cabecera | Valor recomendado | Protege contra |
|---|---|---|
| `Content-Security-Policy` | `default-src 'self'` | XSS, data injection |
| `X-Frame-Options` | `DENY` | Clickjacking |
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains; preload` | SSL stripping |
| `X-Content-Type-Options` | `nosniff` | MIME sniffing |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Información en Referer |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` | APIs del navegador |
| `X-XSS-Protection` | `0` (desactivado, obsoleto) | — |

```http
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
X-Frame-Options: DENY
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
```

## Dependency Vulnerabilities

### npm audit

```bash
npm audit                 # Escanea vulnerabilidades
npm audit fix             # Corrige automáticamente
npm audit fix --force     # Forza correcciones (puede romper)
```

### Snyk

```bash
npm install -g snyk
snyk test                  # Análisis de dependencias
snyk monitor               # Monitoreo continuo
```

### Dependabot (GitHub)

Configura Dependabot en `.github/dependabot.yml`:

```yaml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
```

### Subresource Integrity (SRI)

```html
<script
  src="https://cdn.example.com/lib.js"
  integrity="sha384-abc123..."
  crossorigin="anonymous"
></script>
```

## Environment Variables y Secrets

### En desarrollo (archivo `.env`)

```bash
# .env (NO comitear)
VITE_API_URL=https://api.example.com
VITE_API_KEY=sk_prod_abc123
```

### Reglas

- **Nunca** comitear `.env` al repositorio (agregar a `.gitignore`)
- Usar prefijo `VITE_` en Vite para exponer variables al frontend
- Variables sensibles solo deben existir en el servidor (backend)
- No almacenar tokens, API keys o secrets en localStorage
- Usar servicios de secrets management (AWS Secrets Manager, HashiCorp Vault)
- Rotar keys periódicamente

## Proyecto: Security Dashboard

El proyecto incluido en este módulo es un **Security Dashboard** interactivo que:

1. **Analiza cabeceras de seguridad** — Lista y configura las cabeceras HTTP esenciales
2. **Valida inputs de usuario** — Demostración de sanitización con DOMPurify, validación de emails, y prevención de XSS
3. **Construye políticas CSP** — Constructor interactivo con checkboxes y generación de header
4. **Simula ataques y defensas** — XSS (peligroso vs seguro), CSRF tokens, SQL/NoSQL injection
5. **Genera reportes** — Cabeceras, CSP violations, tokens CSRF

## Ejercicios Prácticos

### Ejercicio 1: XSS — Identifica y corrige

Dado este componente vulnerable:

```jsx
function UserBio({ bio }) {
  return <div dangerouslySetInnerHTML={{ __html: bio }} />
}
```

**Tarea:** Reemplázalo con una versión segura que use React escaping y una versión sanitizada con DOMPurify.

### Ejercicio 2: Construye una CSP

Usando el constructor interactivo de CSP (ruta `/csp`), crea una política que:
- Solo permita scripts del mismo origen y con nonce
- Bloquee plugins (Flash)
- Solo permita imágenes del mismo origen
- Envíe reportes a `/csp-reports`

### Ejercicio 3: Implementa CSRF Tokens

Agrega un token CSRF a un formulario de transferencia simulado:
1. Genera un token con `crypto.getRandomValues()`
2. Inclúyelo como campo oculto en el formulario
3. Valida el token al enviar el formulario
4. Simula un ataque sin token y muestra un error

### Ejercicio 4: Security Headers Audit

Usa el dashboard de cabeceras (ruta `/headers`):
1. Activa todas las cabeceras de seguridad
2. Explica qué protege cada una
3. Genera el bloque completo de cabeceras
4. Verifica un sitio real con <https://securityheaders.com>

### Ejercicio 5: SQL Injection Lab

En la página de inyección (ruta `/injection`):
1. Ingresa un ID normal (ej. `1`) — observa el resultado esperado
2. Ingresa `1' OR '1'='1` — observa cómo se devuelven todos los registros
3. Explica por qué funciona y cómo prevenirlo con parameterized queries
4. Implementa una función `safeQuery(input)` que prevenga la inyección

## Cómo ejecutar

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Vista previa de producción
npm run preview
```

---

## 📚 Recursos adicionales

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [CSP Evaluator (Google)](https://csp-evaluator.withgoogle.com/)
- [Security Headers](https://securityheaders.com/)
- [Mozilla Observatory](https://observatory.mozilla.org/)
- [Let's Encrypt](https://letsencrypt.org/)
- [Snyk](https://snyk.io/)
- [npm audit](https://docs.npmjs.com/cli/v10/commands/npm-audit)
- [DOMPurify GitHub](https://github.com/cure53/DOMPurify)

---

> **Nota:** Este módulo es educativo. Las demostraciones de ataques son simuladas y seguras.
> Nunca ejecutes ataques contra sistemas sin autorización explícita.

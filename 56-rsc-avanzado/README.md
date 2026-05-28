# 56 — RSC Avanzado

**React Server Components en profundidad**: Server Components, Streaming, Server Actions, Suspense, caching, y patrones avanzados con React 19 y Next.js 15.

---

## Tabla de contenidos

- [Conceptos fundamentales](#conceptos-fundamentales)
- [Server Components vs Client Components](#server-components-vs-client-components)
- [La regla "use client"](#la-regla-use-client)
- [Server Actions y mutaciones](#server-actions-y-mutaciones)
- [Streaming y Suspense](#streaming-y-suspense)
- [Data Fetching: paralelo, secuencial, deduplicación](#data-fetching-paralelo-secuencial-deduplicación)
- [Server Components con bases de datos](#server-components-con-bases-de-datos)
- [Caching: Full Route Cache, Data Cache, revalidación](#caching-full-route-cache-data-cache-revalidación)
- [Patrones de rendimiento](#patrones-de-rendimiento)
- [Seguridad: Server Actions y CSRF](#seguridad-server-actions-y-csrf)
- [Proyecto: Blog con Server Components](#proyecto-blog-con-server-components)
- [Ejercicios prácticos](#ejercicios-prácticos)
- [Cómo ejecutar](#cómo-ejecutar)

---

## Conceptos fundamentales

Los **React Server Components (RSC)** representan un cambio de paradigma en React. Por primera vez, los componentes pueden ejecutarse **exclusivamente en el servidor**, enviando solo el resultado renderizado al cliente.

### ¿Por qué existen los RSC?

Antes de RSC, todo componente React se ejecutaba en el cliente:
- El código de todos los componentes se enviaba al navegador
- Las consultas a bases de datos requerían una API separada (REST/GraphQL)
- El estado debía hidratarse completamente antes de cualquier interacción

Con RSC, los componentes se ejecutan en el servidor:
- **Cero JavaScript** enviado al cliente para componentes que solo renderizan
- **Acceso directo** a bases de datos, sistemas de archivos, APIs internas
- **Caching automático** a nivel de servidor

### Arquitectura de renderizado

```
Cliente                    Servidor
┌─────────────┐           ┌──────────────────┐
│ Client      │           │ Server           │
│ Components  │◄──────HTML► Components (RSC) │
│ (interactivo)│           │ (datos, lógica)  │
│ "use client" │           │ async, DB, FS    │
└─────────────┘           └──────────────────┘
     ▲                           │
     │        JavaScript         │
     └───────────────────────────┘
```

---

## Server Components vs Client Components

### Server Components (comportamiento por defecto)

```tsx
// ✅ Server Component — sin "use client"
async function PostList() {
  const posts = await db.post.findMany();
  return (
    <div>
      {posts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
```

**Características:**
- Se ejecutan **solo en el servidor**
- Pueden ser `async` y hacer `await` directamente
- Acceso directo a DB, APIs, filesystem, tokens
- No añaden JavaScript al bundle del cliente
- Pueden importar Server y Client Components
- Pueden pasar props serializables a Client Components

**Cuándo usarlos:**
| Situación | Usar Server Component |
|---|---|
| Fetching de datos inicial | ✅ Siempre |
| Acceso a DB o backend interno | ✅ Siempre |
| Renderizado de contenido estático | ✅ Siempre |
| Componentes sin interactividad | ✅ Siempre |
| Lógica sensible (tokens, claves) | ✅ Siempre |

### Client Components ("use client")

```tsx
"use client"; // ← Directiva obligatoria

import { useState } from "react";

function LikeButton() {
  const [liked, setLiked] = useState(false);
  return (
    <button onClick={() => setLiked(!liked)}>
      {liked ? "❤️" : "🤍"}
    </button>
  );
}
```

**Características:**
- Se ejecutan en el **cliente** (y también en el servidor durante SSR)
- Tienen acceso a hooks de React (`useState`, `useEffect`, etc.)
- Responden a eventos del usuario (`onClick`, `onChange`)
- Acceden a APIs del navegador (`window`, `document`)
- Añaden JavaScript al bundle del cliente

**Cuándo usarlos:**
| Situación | Usar Client Component |
|---|---|
| useState / useReducer | ✅ Obligatorio |
| useEffect / useLayoutEffect | ✅ Obligatorio |
| useContext | ✅ Obligatorio |
| onClick / onSubmit / onChange | ✅ Obligatorio |
| window / document | ✅ Obligatorio |
| useCallback / useMemo | ✅ Obligatorio |
| useFormStatus / useActionState | ✅ Obligatorio |

---

## La regla "use client"

La directiva `"use client"` es un **boundary** que marca dónde termina el servidor y comienza el cliente.

### Reglas importantes

1. **Todo componente SIN "use client" es Server Component** por defecto en el App Router
2. **"use client" debe ser la primera línea** del archivo (antes de cualquier import)
3. **Los Server Components NO pueden**:
   - Usar hooks (`useState`, `useEffect`, etc.)
   - Usar event handlers (`onClick`, `onSubmit`)
   - Acceder a APIs del navegador
4. **Los Server Components SÍ pueden**:
   - Ser `async`
   - Importar y renderizar Client Components
   - Pasar props serializables a Client Components

### Árbol de componentes

```
      Layout (Server)
         │
    ┌────┴────┐
    │         │
  Page     Navbar
(Server)  (Client)
    │
 PostCard
(Server)
    │
  ┌──┴──┐
  │     │
 Text  LikeButton
(SC)  (Client)
```

### Serialización de props

Las props que pasas de un Server a un Client Component deben ser serializables:

```tsx
// ✅ Válido: strings, numbers, objects, arrays, Date
<ClientComponent
  name="Juan"
  count={42}
  data={{ key: "value" }}
  items={[1, 2, 3]}
  date={new Date()}
/>

// ❌ Inválido: functions, JSX, Symbols, Map, Set
<ClientComponent
  onClick={() => {}}      // Error: functions no son serializables
  element={<div/>}        // Error: JSX no es serializable
  map={new Map()}          // Error
/>
```

---

## Server Actions y mutaciones

Las **Server Actions** son funciones asíncronas que se ejecutan en el servidor pero se invocan desde el cliente. Eliminan la necesidad de crear endpoints API para mutaciones simples.

### Sintaxis básica

```ts
"use server";

export async function createPost(formData: FormData) {
  const title = formData.get("title");
  // validar, guardar en DB...
  revalidatePath("/posts");
}
```

### Uso con formularios

```tsx
"use client";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Enviando..." : "Enviar"}
    </button>
  );
}

function CommentForm() {
  const [state, formAction] = useActionState(submitAction, null);

  return (
    <form action={formAction}>
      <input name="content" required />
      <SubmitButton />
      {state?.error && <p className="error">{state.error}</p>}
    </form>
  );
}
```

### Revalidación

```ts
import { revalidatePath, revalidateTag } from "next/cache";

// Revalidar una ruta específica
revalidatePath("/posts/mi-post");

// Revalidar todas las rutas que coincidan con el patrón
revalidatePath("/posts/[slug]");

// Revalidar por tag de fetch
revalidateTag("comments");
```

### Server Action en archivo separado

```ts
// app/actions/comments.ts
"use server";

import { revalidatePath } from "next/cache";
import { addComment } from "@/lib/data";

export async function submitComment(formData: FormData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const content = formData.get("content");

  if (!name || typeof name !== "string") {
    return { error: "El nombre es requerido" };
  }

  if (!email || !email.includes("@")) {
    return { error: "Email inválido" };
  }

  await addComment({ name, email, content });
  revalidatePath("/posts/[slug]");
  return { success: "Comentario añadido" };
}
```

---

## Streaming y Suspense

El **Streaming** permite enviar HTML al cliente progresivamente, mejorando el Time To First Byte (TTFB) y la percepción de velocidad.

### Suspense Boundary

```tsx
import { Suspense } from "react";

async function PostPage({ slug }: { slug: string }) {
  const post = await getPost(slug); // Rápido, bloquea

  return (
    <article>
      <PostContent post={post} /> {/* Renderizado inmediato */}

      <Suspense fallback={<CommentsSkeleton />}>
        <Comments slug={slug} /> {/* Streamed cuando esté listo */}
      </Suspense>
    </article>
  );
}
```

### loading.tsx

Next.js proporciona `loading.tsx` como un Suspense boundary automático para la ruta:

```tsx
// app/posts/[slug]/loading.tsx
export default function Loading() {
  return (
    <div className="post-skeleton">
      <div className="skeleton skeleton-h1" />
      <div className="skeleton skeleton-text" />
      <div className="skeleton skeleton-text" />
    </div>
  );
}
```

### Patrones de streaming

```tsx
// Múltiples boundaries independientes
function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Suspense fallback={<ProfileSkeleton />}>
        <UserProfile />      {/* Stream 1 */}
      </Suspense>
      <Suspense fallback={<FeedSkeleton />}>
        <ActivityFeed />     {/* Stream 2 */}
      </Suspense>
      <Suspense fallback={<StatsSkeleton />}>
        <Analytics />        {/* Stream 3 */}
      </Suspense>
    </div>
  );
}
```

Cada `Suspense` boundary es independiente. El HTML se envía al cliente tan pronto como cada uno termina de renderizar.

### ¿Cómo funciona el Streaming?

1. El servidor comienza a renderizar la página
2. Cuando encuentra un `<Suspense>`, inmediatamente envía el fallback
3. Continúa renderizando el resto de la página
4. Cuando el contenido dentro del Suspense está listo, envía el HTML real
5. El cliente reemplaza el fallback con el contenido real

---

## Data Fetching: paralelo, secuencial, deduplicación

### Fetching paralelo (recomendado)

```tsx
// ✅ Paralelo — ambos fetch comienzan al mismo tiempo
async function Page() {
  const [posts, categories] = await Promise.all([
    getPosts(),
    getCategories(),
  ]);

  return (
    <div>
      <PostList posts={posts} />
      <CategoryList categories={categories} />
    </div>
  );
}
```

### Fetching secuencial (cuando hay dependencias)

```tsx
// ✅ Secuencial — necesario cuando B depende de A
async function AuthorPosts({ authorId }: { authorId: string }) {
  const author = await getAuthor(authorId);
  const posts = await getPostsByAuthor(author.id); // necesita author.id

  return <PostList posts={posts} />;
}
```

### Fetching en paralelo con múltiples Suspense

```tsx
async function Page() {
  return (
    <div>
      <Suspense fallback={<Skeleton />}>
        <SlowData />       {/* Se renderiza independientemente */}
      </Suspense>
      <Suspense fallback={<Skeleton />}>
        <AnotherSlowData /> {/* También en paralelo */}
      </Suspense>
    </div>
  );
}
```

### Deduplicación automática

Next.js **deduplica automáticamente** los fetch requests cuando el mismo recurso se solicita múltiples veces en el mismo árbol de componentes:

```tsx
// ⚡ getCurrentUser() se ejecuta UNA SOLA VEZ
async function Header() {
  const user = await getCurrentUser();
  return <header>{user.name}</header>;
}

async function Sidebar() {
  const user = await getCurrentUser(); // Deduplicado
  return <aside>{user.avatar}</aside>;
}

async function Page() {
  return (
    <div>
      <Header />
      <Sidebar />
    </div>
  );
}
```

Esto funciona porque Next.js mantiene un cache de las promesas durante el renderizado. Si dos componentes llaman a la misma función asíncrona, reciben la misma promesa.

---

## Server Components con bases de datos

Una de las ventajas más potentes de RSC es el **acceso directo a bases de datos** sin necesidad de una capa API.

### Consulta directa desde el componente

```tsx
// app/posts/page.tsx — Server Component
import { db } from "@/lib/db";

export default async function PostsPage() {
  const posts = await db.post.findMany({
    include: { author: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      {posts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
```

### Con Prisma ORM

```ts
// lib/db.ts
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const db = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
```

### Con PostgreSQL nativo

```ts
// lib/db.ts
import { Pool } from "pg";

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function query(text: string, params?: any[]) {
  const result = await pool.query(text, params);
  return result.rows;
}
```

### Ventajas de consultar DB directo desde Server Components

1. **Sin capa API** — no necesitas crear endpoints REST/GraphQL para leer datos
2. **Menos latency** — la DB está cerca del servidor
3. **Type safety** — tipos compartidos entre DB y UI
4. **Caching** — los resultados se cachean automáticamente
5. **Autenticación segura** — tokens y sesiones nunca llegan al cliente

---

## Caching: Full Route Cache, Data Cache, revalidación

Next.js 15 tiene un sistema de caching en múltiples niveles:

### Full Route Cache

El **Full Route Cache** almacena el HTML renderizado de rutas estáticas. Se genera en build time.

```tsx
// Esta página es estática (cached en build time)
export default async function AboutPage() {
  return <h1>About</h1>;
}
```

### Data Cache

El **Data Cache** almacena los resultados de fetch requests:

```ts
// Estrategias de data cache
fetch(url);                                    // force-cache (default)
fetch(url, { cache: "force-cache" });         // igual que default
fetch(url, { cache: "no-store" });            // siempre fresh
fetch(url, { next: { revalidate: 60 } });     // ISR: revalida cada 60s
```

### Router Cache

El **Router Cache** en el cliente almacena páginas visitadas para navegación instantánea. Se limpia con `router.refresh()`.

### Revalidación

#### Time-based (ISR)

```ts
fetch(url, { next: { revalidate: 300 } }); // Revalida cada 5 minutos
```

#### On-demand

```ts
import { revalidatePath, revalidateTag } from "next/cache";

// Por ruta
revalidatePath("/posts");

// Por tag
fetch(url, { next: { tags: ["posts"] } });
// ...
revalidateTag("posts");
```

### Static vs Dynamic

```tsx
// Static (generado en build)
export default function StaticPage() {
  return <h1>Static</h1>;
}

// Dynamic (cada request)
export const dynamic = "force-dynamic";
export default async function DynamicPage() {
  const data = await fetch("https://api.example.com/data", {
    cache: "no-store",
  });
  return <div>{data}</div>;
}
```

---

## Patrones de rendimiento

### Streaming y progressive hydration

El streaming permite que el navegador comience a renderizar partes de la página mientras el servidor sigue generando el resto:

```
Tiempo:  0────2s────4s────6s
         │     │     │     │
Sin      ├─────┴─────┴─────┤
streaming│  TTFB    Paint  │
         │                 │
Con      ├──┬──┬──────────┤
streaming│T │P1│    P2    │
         │T│  │           │
         │F│  │           │
         │B│  │           │
```

### Islands architecture

Los Client Components actúan como "islas" de interactividad en un mar de Server Components estáticos:

```tsx
// El 90% de la página es Server Component (cero JS)
async function ProductPage({ id }: { id: string }) {
  const product = await getProduct(id);

  return (
    <div>
      {/* Server Component — sin JS */}
      <ProductDescription product={product} />

      {/* Client Component — isla de interactividad */}
      <AddToCartButton productId={product.id} />

      {/* Server Component — sin JS */}
      <RelatedProducts category={product.category} />
    </div>
  );
}
```

### Data prefetching con React.cache

```ts
import { cache } from "react";

export const getPost = cache(async (slug: string) => {
  const post = await db.post.findUnique({ where: { slug } });
  return post;
});
```

`React.cache` asegura que la misma función con los mismos argumentos solo se ejecute una vez durante el renderizado, incluso si se llama desde múltiples componentes.

---

## Seguridad: Server Actions y CSRF

### Protección CSRF automática

Next.js protege todas las Server Actions contra ataques CSRF de forma automática:

1. Se genera un **token secreto** en el servidor
2. El token se asocia a la sesión mediante una **cookie httpOnly**
3. Antes de ejecutar la acción, se verifica el header `Origin` o `Referer`
4. Si el origen no coincide con el dominio, la acción es rechazada

### Validación del lado del servidor

```ts
"use server";

export async function submitComment(formData: FormData) {
  const name = formData.get("name") as string | null;
  const email = formData.get("email") as string | null;
  const content = formData.get("content") as string | null;

  // Validar en el servidor (NUNCA confiar en el cliente)
  if (!name || name.trim().length === 0) {
    return { error: "El nombre es requerido" };
  }

  if (!email || !email.includes("@")) {
    return { error: "Email inválido" };
  }

  if (!content || content.trim().length < 3) {
    return { error: "El comentario debe tener al menos 3 caracteres" };
  }

  // ✅ Todo validado — guardar
  await saveComment({ name, email, content });
  revalidatePath("/posts/[slug]");
  return { success: "Comentario añadido" };
}
```

### Buenas prácticas

1. **Validar siempre** en el servidor — el cliente puede enviar cualquier cosa
2. **Usar tipos seguros** con TypeScript para evitar inyecciones
3. **Rate limiting** — limitar el número de acciones por usuario/minuto
4. **Sanitizar HTML** — nunca renderizar HTML directamente del usuario sin sanitizar
5. **No exponer IDs sensibles** — usar slugs en lugar de IDs numéricos secuenciales

---

## Proyecto: Blog con Server Components

Este proyecto implementa un blog completo con:

### Arquitectura

```
app/
├── layout.tsx            ← Root layout (Server)
├── page.tsx              ← Home (Server)
├── globals.css           ← Estilos globales
├── about/
│   └── page.tsx          ← About (Server, estática)
├── posts/
│   ├── page.tsx          ← Lista de posts (Server, con filtros)
│   └── [slug]/
│       ├── page.tsx      ← Post individual (Server + Suspense)
│       ├── loading.tsx   ← Skeleton loading
│       ├── error.tsx     ← Error boundary (Client)
│       ├── comments.tsx  ← Comentarios (Server, streamed)
│       └── comment-form.tsx ← Formulario (Client + Server Action)
├── api/
│   └── posts/
│       ├── route.ts      ← API GET /api/posts
│       └── [slug]/
│           └── route.ts  ← API GET /api/posts/[slug]
└── actions/
    └── comments.ts       ← Server Actions
```

### Flujo de datos

```
1. Usuario visita /posts/[slug]
2. Next.js renderiza el Server Component page.tsx
3. page.tsx obtiene el post (rápido, 200ms simulado)
4. El post se renderiza inmediatamente y se envía al cliente
5. La sección de comentarios está envuelta en <Suspense>
6. Next.js envía primero el fallback (skeleton)
7. comments.tsx tarda 2s (simulado) en obtener los comentarios
8. Cuando está listo, el HTML se envía al cliente vía streaming
9. El cliente reemplaza el skeleton por los comentarios reales
10. El usuario puede añadir comentarios vía Server Action
```

---

## Ejercicios prácticos

### Ejercicio 1: Convertir un Client Component a Server Component

El archivo `components/PostCard.tsx` es un Server Component. Identifica qué partes podrían necesitar interactividad y sepáralas en un Client Component.

**Objetivo:** Entender el boundary entre Server y Client Components.

**Pistas:**
- El contenido del post no necesita interactividad → Server Component
- Un botón de "like" necesitaría useState → Client Component

### Ejercicio 2: Añadir filtro de búsqueda

En `app/posts/page.tsx`, añade un campo de búsqueda que filtre posts por título.

**Objetivo:** Implementar searchParams y filtrado del lado del servidor.

**Pistas:**
- Usa `searchParams` en el Server Component
- El formulario de búsqueda debe ser un Client Component
- Usa `useRouter` y `useSearchParams` para actualizar la URL

### Ejercicio 3: Implementar paginación

Añade paginación a la lista de posts.

**Objetivo:** Implementar paginación con Server Components.

**Pistas:**
- Usa searchParams para la página actual (`?page=1`)
- Limita los posts por página (ej: 3 por página)
- Añade botones "Anterior" y "Siguiente"

### Ejercicio 4: Server Action con notificaciones toast

Modifica el formulario de comentarios para que muestre una notificación toast en lugar de un mensaje inline.

**Objetivo:** Usar hooks de React 19 con Server Actions.

**Pistas:**
- Crea un componente `Toast` con estado
- Usa `useActionState` para manejar el estado del formulario
- Muestra el toast durante 3 segundos

### Ejercicio 5: Añadir analytics con Suspense

Crea un componente `PostAnalytics` que muestre estadísticas del post (visitas, tiempo de lectura) y que se cargue vía streaming con Suspense.

**Objetivo:** Implementar streaming con datos lentos.

**Pistas:**
- Simula un delay de 3s con `delay(3000)`
- Envuelve el componente en `<Suspense>`
- Muestra un skeleton mientras carga

---

## Cómo ejecutar

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Build de producción
npm run build

# Iniciar servidor de producción
npm start

# Lint
npm run lint
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## Recursos adicionales

- [React Server Components — React Docs](https://react.dev/reference/rsc/server-components)
- [Next.js App Router — Next.js Docs](https://nextjs.org/docs/app)
- [Server Actions — Next.js Docs](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)
- [Streaming and Suspense — Next.js Docs](https://nextjs.org/docs/app/building-your-application/routing/loading-ui-and-streaming)
- [Caching — Next.js Docs](https://nextjs.org/docs/app/building-your-application/caching)

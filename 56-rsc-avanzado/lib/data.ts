export interface Post {
  slug: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  date: string;
  tags: string[];
}

export interface Comment {
  id: string;
  postSlug: string;
  author: string;
  email: string;
  content: string;
  date: string;
}

const posts: Post[] = [
  {
    slug: "server-components-vs-client-components",
    title: "Server Components vs Client Components",
    content: `## ¿Qué son los React Server Components?

Los **React Server Components (RSC)** son componentes que se ejecutan **exclusivamente en el servidor**. Su código nunca se envía al cliente, lo que reduce el bundle size y mejora el rendimiento.

### Beneficios clave

- **Cero JavaScript en client**: Los RSC no añaden nada al bundle del cliente
- **Acceso directo a datos**: Pueden consultar bases de datos, APIs, filesystem directamente
- **Seguridad**: Tokens, claves y lógica sensible nunca llegan al cliente
- **Caching automático**: Los resultados se cachean y revalidan

### Cuándo usar Server Components

- Fetching de datos inicial
- Acceso a recursos del servidor (DB, FS)
- Componentes que no necesitan interactividad
- Páginas estáticas o con datos dinámicos del servidor

### Cuándo usar Client Components ("use client")

- **useState, useReducer** — estado local
- **useEffect** — efectos secundarios
- **useContext** — contexto
- **useCallback, useMemo** — optimizaciones
- **onClick, onChange** — event handlers
- **window, document** — APIs del browser

\`\`\`tsx
// Server Component (por defecto)
async function PostList() {
  const posts = await db.post.findMany();
  return posts.map(p => <PostCard key={p.id} post={p} />);
}

// Client Component
'use client';
function LikeButton() {
  const [liked, setLiked] = useState(false);
  return <button onClick={() => setLiked(!liked)}>❤️</button>;
}
\`\`\`
`,
    excerpt:
      "Aprende la diferencia fundamental entre Server y Client Components en React 19 y cuándo usar cada uno.",
    author: "Carlos Hernández",
    date: "2025-12-01",
    tags: ["RSC", "React 19", "Arquitectura"],
  },
  {
    slug: "server-actions-y-mutaciones",
    title: "Server Actions y Mutaciones",
    content: `## Server Actions en React 19

Las **Server Actions** permiten ejecutar código del lado del servidor directamente desde el cliente, eliminando la necesidad de APIs REST/GraphQL para mutaciones simples.

### Cómo funcionan

Una Server Action es una función \`async\` que se ejecuta en el servidor pero se llama desde el cliente.

\`\`\`ts
'use server';

export async function createPost(formData: FormData) {
  const title = formData.get('title');
  await db.post.create({ data: { title } });
  revalidatePath('/posts');
}
\`\`\`

### Formularios con Server Actions

\`\`\`tsx
'use client';
import { useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Enviando...' : 'Enviar'}
    </button>
  );
}
\`\`\`

### Revalidación

- **revalidatePath(path)** — revalida una ruta específica
- **revalidateTag(tag)** — revalida por tag de cache
- **redirect(path)** — redirige después de la mutación

### Seguridad

Next.js protege automáticamente contra CSRF en Server Actions mediante:
- Verificación de Origin/Referer headers
- Cookies secretas para validación de acciones
`,
    excerpt:
      "Domina las Server Actions de React 19 para mutaciones seguras con protección CSRF integrada.",
    author: "María García",
    date: "2025-12-05",
    tags: ["Server Actions", "Mutaciones", "Formularios"],
  },
  {
    slug: "streaming-y-suspense",
    title: "Streaming y Suspense Boundaries",
    content: `## Streaming con Suspense

El **Streaming** permite enviar HTML progresivamente al cliente mientras se renderizan componentes en el servidor.

### Suspense Boundaries

\`\`\`tsx
import { Suspense } from 'react';

export default function Page() {
  return (
    <div>
      <h1>Mi Post</h1>
      <PostContent slug={slug} /> {/* Renderizado inmediato */}
      <Suspense fallback={<CommentsSkeleton />}>
        <Comments postSlug={slug} /> {/* Streamed cuando esté listo */}
      </Suspense>
    </div>
  );
}
\`\`\`

### loading.tsx

Next.js proporciona un archivo especial \`loading.tsx\` que actúa como Suspense boundary automático para la ruta y sus hijos:

\`\`\`tsx
export default function Loading() {
  return <PostSkeleton />;
}
\`\`\`

### Ventajas del Streaming

1. **Time To First Byte (TTFB)** reducido
2. **First Paint** más rápido
3. **Progressive Enhancement** natural
4. **Mejor experiencia en conexiones lentas**

### Patrones avanzados

\`\`\`tsx
// Streaming con múltiples boundaries
function Page() {
  return (
    <div>
      <Suspense fallback={<HeaderSkeleton />}>
        <Header />
      </Suspense>
      <Suspense fallback={<ContentSkeleton />}>
        <SlowContent />
      </Suspense>
      <Suspense fallback={<SidebarSkeleton />}>
        <Sidebar />
      </Suspense>
    </div>
  );
}
\`\`\`
`,
    excerpt:
      "Implementa streaming progresivo con Suspense boundaries para una experiencia de carga óptima.",
    author: "Ana López",
    date: "2025-12-10",
    tags: ["Streaming", "Suspense", "Rendimiento"],
  },
  {
    slug: "patrones-de-data-fetching",
    title: "Patrones de Data Fetching",
    content: `## Patrones de obtención de datos

### Fetching Paralelo

Cuando múltiples datos son independientes, debes obtenerlos en paralelo para minimizar el tiempo de carga:

\`\`\`tsx
// ✅ Paralelo (recomendado)
async function Page() {
  const [posts, categories] = await Promise.all([
    getPosts(),
    getCategories(),
  ]);
  return <Layout posts={posts} categories={categories} />;
}

// ❌ Secuencial (más lento)
async function Page() {
  const posts = await getPosts();
  const categories = await getCategories(); // Espera a posts
  return <Layout posts={posts} categories={categories} />;
}
\`\`\`

### Fetching Secuencial (cuando hay dependencias)

\`\`\`tsx
async function AuthorPosts({ authorId }: { authorId: string }) {
  const author = await getAuthor(authorId); // Necesitamos esto primero
  const posts = await getPostsByAuthor(author.id); // Depende de author
  return <PostList posts={posts} />;
}
\`\`\`

### Deduplicación Automática

Next.js deduplica peticiones automáticamente cuando el mismo fetch se llama múltiples veces en el mismo árbol de componentes:

\`\`\`tsx
// Este fetch solo se ejecuta UNA vez
async function Header() {
  const user = await getCurrentUser(); // fetch user
  return <div>{user.name}</div>;
}

async function Sidebar() {
  const user = await getCurrentUser(); // ¡MISMO fetch! Deduplicado
  return <div>{user.avatar}</div>;
}
\`\`\`

### Caching y Revalidación

\`\`\`ts
// Cache estático (por defecto)
fetch('https://api.example.com/posts');

// Revalidación temporal
fetch('https://api.example.com/posts', { next: { revalidate: 60 } });

// Sin cache (siempre fresh)
fetch('https://api.example.com/posts', { cache: 'no-store' });
\`\`\`
`,
    excerpt:
      "Aprende los patrones de fetching paralelo, secuencial y deduplicación en Server Components.",
    author: "Carlos Hernández",
    date: "2025-12-15",
    tags: ["Data Fetching", "Rendimiento", "Patrones"],
  },
  {
    slug: "caching-y-revalidacion",
    title: "Caching y Revalidación en Next.js",
    content: `## Sistema de Caching en Next.js 15

### Full Route Cache (FRC)

El **Full Route Cache** almacena el HTML generado de rutas estáticas en build time.

### Data Cache

El **Data Cache** almacena resultados de fetch requests:

\`\`\`ts
// Estrategias de cache
fetch(url, { cache: 'force-cache' });   // Default, como static
fetch(url, { cache: 'no-store' });       // Siempre fresh
fetch(url, { next: { revalidate: 3600 } }); // ISR-style
\`\`\`

### Router Cache

El Router Cache en cliente almacena páginas visitadas para navegación instantánea.

### Revalidación

#### Time-based
\`\`\`ts
fetch(url, { next: { revalidate: 60 } }); // Cada 60 segundos
\`\`\`

#### On-demand
\`\`\`ts
import { revalidatePath, revalidateTag } from 'next/cache';

// Revalidar una ruta
revalidatePath('/posts');

// Revalidar por tag
revalidateTag('posts');
\`\`\`

### Static vs Dynamic

\`\`\`ts
// Static (generado en build)
export default function Page() {
  return <h1>About</h1>;
}

// Dynamic (generado en cada request)
export const dynamic = 'force-dynamic';
export default async function Page() {
  const data = await getData();
  return <div>{data}</div>;
}
\`\`\`
`,
    excerpt:
      "Entiende el sistema completo de caching en Next.js: Full Route Cache, Data Cache y revalidación.",
    author: "María García",
    date: "2025-12-20",
    tags: ["Caching", "Revalidación", "Rendimiento"],
  },
  {
    slug: "seguridad-en-server-actions",
    title: "Seguridad en Server Actions",
    content: `## Protección CSRF Automática

Next.js implementa protección CSRF (Cross-Site Request Forgery) de forma automática para todas las Server Actions.

### Cómo funciona

1. Cada Server Action genera un **token secreto** en el servidor
2. El token se asocia a una **cookie** httpOnly
3. Cuando se invoca la acción, se verifica que el Origin/Referer header coincida con el dominio
4. Si no coinciden, la acción es rechazada

### Validación del lado del servidor

\`\`\`ts
'use server';

export async function submitComment(formData: FormData) {
  const name = formData.get('name');
  const email = formData.get('email');
  const content = formData.get('content');

  if (!name || typeof name !== 'string') {
    return { error: 'El nombre es requerido' };
  }

  if (!email || !email.includes('@')) {
    return { error: 'Email inválido' };
  }

  if (!content || typeof content !== 'string' || content.length < 3) {
    return { error: 'El comentario debe tener al menos 3 caracteres' };
  }

  await saveComment({ name, email, content });
  revalidatePath('/posts/[slug]');
  return { success: 'Comentario añadido correctamente' };
}
\`\`\`

### Buenas prácticas de seguridad

1. **Validar siempre** los datos en el servidor
2. **Usar tipos seguros** con TypeScript
3. **Limitar rate** para prevenir spam
4. **Sanitizar** contenido HTML
5. **No confiar** en datos del cliente
`,
    excerpt:
      "Protege tus formularios con la seguridad CSRF integrada de Server Actions y buenas prácticas.",
    author: "Ana López",
    date: "2025-12-25",
    tags: ["Seguridad", "Server Actions", "CSRF"],
  },
];

const comments: Comment[] = [];

function generateCommentsForPosts() {
  if (comments.length > 0) return;
  const commentTemplates = [
    { author: "Pedro Martínez", email: "pedro@email.com", content: "Excelente artículo, muy bien explicado. Me ayudó a entender mejor los conceptos." },
    { author: "Laura Sánchez", email: "laura@email.com", content: "Gracias por compartir este conocimiento. ¿Tienes algún recurso adicional para profundizar?" },
    { author: "Diego Ramírez", email: "diego@email.com", content: "Muy útil. Apliqué estos patrones en mi proyecto y noté una mejora significativa en rendimiento." },
    { author: "Sofía Torres", email: "sofia@email.com", content: "Buen artículo. Una pregunta: ¿cómo manejarías el caso de uso X con Server Actions?" },
    { author: "Roberto Díaz", email: "roberto@email.com", content: "Llevo tiempo usando React y este artículo me aclaró varias dudas sobre RSC. ¡Gran trabajo!" },
  ];

  let commentId = 1;
  for (const post of posts) {
    const numComments = 3 + Math.floor(Math.random() * 3);
    for (let i = 0; i < numComments && i < commentTemplates.length; i++) {
      const template = commentTemplates[(commentId - 1) % commentTemplates.length];
      comments.push({
        id: `c${commentId}`,
        postSlug: post.slug,
        author: template.author,
        email: template.email,
        content: template.content,
        date: new Date(2025, 11, 1 + commentId).toISOString().split("T")[0],
      });
      commentId++;
    }
  }
}

generateCommentsForPosts();

export async function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getPosts(): Promise<Post[]> {
  await delay(300);
  return posts;
}

export async function getPost(slug: string): Promise<Post | null> {
  await delay(200);
  return posts.find((p) => p.slug === slug) ?? null;
}

export async function getComments(postSlug: string): Promise<Comment[]> {
  await delay(2000);
  return comments.filter((c) => c.postSlug === postSlug);
}

export async function addComment(comment: Omit<Comment, "id" | "date">): Promise<Comment> {
  await delay(100);
  const newComment: Comment = {
    ...comment,
    id: `c${Date.now()}`,
    date: new Date().toISOString().split("T")[0],
  };
  comments.push(newComment);
  return newComment;
}

export async function deleteCommentById(id: string): Promise<boolean> {
  await delay(100);
  const index = comments.findIndex((c) => c.id === id);
  if (index === -1) return false;
  comments.splice(index, 1);
  return true;
}

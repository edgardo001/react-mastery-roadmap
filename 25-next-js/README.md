# 25 — Next.js App Router (Server Components + Server Actions)

Next.js es el meta-framework React más usado en producción. Con el App Router, introduces Server Components por defecto, Server Actions para mutaciones sin API endpoints, y streaming con Suspense. Aprenderás a crear una app full-stack con Next.js 15+.

## Conceptos Clave

### App Router vs Pages Router
- `app/` directory con layout anidados
- Server Components por defecto (menos JS en cliente)
- Client Components con `'use client'`

### Layouts y Nested Routing
```tsx
// app/layout.tsx — layout raíz (obligatorio)
export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <header>Navbar</header>
        <main>{children}</main>
        <footer>Footer</footer>
      </body>
    </html>
  );
}
```

```tsx
// app/dashboard/layout.tsx — layout anidado
export default function DashboardLayout({ children }) {
  return (
    <section>
      <aside>Sidebar</aside>
      {children}
    </section>
  );
}
```

### Server Components
```tsx
// app/users/page.tsx — Server Component (por defecto)
import { db } from '@/lib/db';

const UsersPage = async () => {
  const users = await db.user.findMany(); // acceso directo a BD

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
};
```

### Client Components
```tsx
'use client'; // ← necesario para interactividad

import { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
};
```

### Server Actions
```tsx
// app/actions/users.ts
'use server';

import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export const createUser = async (formData: FormData) => {
  const name = formData.get('name');
  const email = formData.get('email');

  await db.user.create({ data: { name, email } });
  revalidatePath('/users'); // actualiza la página sin recargar
};
```

```tsx
// app/users/page.tsx
import { createUser } from '../actions/users';

export default function UsersPage() {
  return (
    <form action={createUser}>
      <input name="name" required />
      <input name="email" type="email" required />
      <button type="submit">Crear</button>
    </form>
  );
}
```

### Data Fetching y Streaming
```tsx
import { Suspense } from 'react';

const Page = () => (
  <section>
    <h1>Dashboard</h1>
    <Suspense fallback={<p>Cargando usuarios...</p>}>
      <UserList />
    </Suspense>
    <Suspense fallback={<p>Cargando posts...</p>}>
      <PostsList />
    </Suspense>
  </section>
);
```

### Metadata y SEO
```tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mi App',
  description: 'Descripción para SEO',
};
```

## ▶️ Cómo ejecutar

```bash
npx create-next-app@latest 25-next-js --typescript --tailwind --eslint
cd 25-next-js
npm run dev
```

Abre http://localhost:3000. Explora las rutas en app/ y prueba Server Actions.

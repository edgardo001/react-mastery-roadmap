import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | RSC Avanzado",
  description:
    "Acerca de este proyecto educativo sobre React Server Components.",
};

export default function AboutPage() {
  return (
    <section className="section about-content">
      <h1>Acerca de este proyecto</h1>

      <p>
        Este proyecto es un recurso educativo para aprender <strong>React Server
        Components (RSC)</strong> en profundidad. Cada post cubre un concepto
        fundamental con explicaciones detalladas y ejemplos de código.
      </p>

      <h2>Conceptos cubiertos</h2>

      <ul className="feature-list">
        <li>
          <span className="feature-icon">🖥️</span>
          <span className="feature-text">
            <strong>Server vs Client Components</strong> — Cuándo y por qué
            usar cada uno, la regla del &quot;use client&quot;
          </span>
        </li>
        <li>
          <span className="feature-icon">📡</span>
          <span className="feature-text">
            <strong>Server Actions</strong> — Mutaciones seguras desde el
            cliente con protección CSRF
          </span>
        </li>
        <li>
          <span className="feature-icon">🌊</span>
          <span className="feature-text">
            <strong>Streaming y Suspense</strong> — Renderizado progresivo
            con Suspense boundaries
          </span>
        </li>
        <li>
          <span className="feature-icon">⚡</span>
          <span className="feature-text">
            <strong>Patrones de Data Fetching</strong> — Paralelo, secuencial
            y deduplicación automática
          </span>
        </li>
        <li>
          <span className="feature-icon">💾</span>
          <span className="feature-text">
            <strong>Caching</strong> — Full Route Cache, Data Cache y
            revalidación
          </span>
        </li>
        <li>
          <span className="feature-icon">🔒</span>
          <span className="feature-text">
            <strong>Seguridad</strong> — CSRF, validación y buenas prácticas
            en Server Actions
          </span>
        </li>
      </ul>

      <h2>Tecnologías</h2>

      <ul className="feature-list">
        <li>
          <span className="feature-icon">⚛️</span>
          <span className="feature-text">
            <strong>React 19</strong> — Server Components, Server Actions,
            useActionState, useFormStatus
          </span>
        </li>
        <li>
          <span className="feature-icon">▲</span>
          <span className="feature-text">
            <strong>Next.js 15</strong> — App Router, Layouts, Streaming,
            Caching
          </span>
        </li>
        <li>
          <span className="feature-icon">📘</span>
          <span className="feature-text">
            <strong>TypeScript</strong> — Tipado seguro en toda la aplicación
          </span>
        </li>
      </ul>
    </section>
  );
}

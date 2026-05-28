import type { Metadata } from "next";
import { getPosts } from "@/lib/data";
import PostCard from "@/components/PostCard";

export const metadata: Metadata = {
  title: "56 - RSC Avanzado | Inicio",
  description:
    "Aprende React Server Components en profundidad con ejemplos prácticos.",
};

export default async function HomePage() {
  const posts = await getPosts();

  return (
    <>
      <section className="hero">
        <h1>React Server Components Avanzado</h1>
        <p>
          Una guía completa sobre Server Components, Client Components,
          Streaming, Server Actions, Suspense, caching y patrones de
          renderizado en React 19 y Next.js 15.
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">Conceptos clave</h2>
        <p className="section-subtitle">
          Explora los artículos para dominar cada concepto de RSC
        </p>
        <div className="grid">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </>
  );
}

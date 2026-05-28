import type { Metadata } from "next";
import { getPosts } from "@/lib/data";
import PostCard from "@/components/PostCard";

export const metadata: Metadata = {
  title: "Todos los Posts | RSC Avanzado",
  description: "Explora todos los artículos sobre React Server Components.",
};

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const allPosts = await getPosts();
  const { tag } = await searchParams;

  const posts = tag
    ? allPosts.filter((p) =>
        p.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
      )
    : allPosts;

  const allTags = [...new Set(allPosts.flatMap((p) => p.tags))];

  return (
    <section className="section">
      <h1 className="section-title">Todos los artículos</h1>
      <p className="section-subtitle">
        {tag
          ? `Filtrando por: ${tag}`
          : "Aprende sobre React Server Components y patrones avanzados"}
      </p>

      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "2rem" }}>
        {allTags.map((t) => (
          <a
            key={t}
            href={tag === t ? "/posts" : `/posts?tag=${encodeURIComponent(t)}`}
            className="btn btn-sm"
            style={{
              background: tag === t ? "var(--accent)" : "var(--bg-secondary)",
              color: tag === t ? "white" : "var(--text-secondary)",
              border: "1px solid var(--border)",
              textDecoration: "none",
            }}
          >
            {t}
          </a>
        ))}
      </div>

      {posts.length === 0 ? (
        <div className="empty-state">
          <p>No hay artículos con ese filtro.</p>
        </div>
      ) : (
        <div className="grid">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </section>
  );
}

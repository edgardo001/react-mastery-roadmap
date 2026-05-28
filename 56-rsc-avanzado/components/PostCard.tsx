import Link from "next/link";
import type { Post } from "@/lib/data";

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="card">
      <h2 className="card-title">
        <Link href={`/posts/${post.slug}`}>{post.title}</Link>
      </h2>
      <p className="card-excerpt">{post.excerpt}</p>
      <div className="card-tags" style={{ marginBottom: "0.75rem" }}>
        {post.tags.map((tag) => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>
      <div className="card-meta">
        <span>{post.author}</span>
        <span>•</span>
        <time dateTime={post.date}>
          {new Date(post.date).toLocaleDateString("es-ES", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
      </div>
    </article>
  );
}

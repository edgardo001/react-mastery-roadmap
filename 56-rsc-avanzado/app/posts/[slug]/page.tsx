import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { getPost, getPosts } from "@/lib/data";
import CommentForm from "./comment-form";
import CommentsSection from "./comments";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) return { title: "Post no encontrado" };

  return {
    title: `${post.title} | RSC Avanzado`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) notFound();

  return (
    <article>
      <header className="post-header">
        <h1>{post.title}</h1>
        <div className="post-meta">
          <span>Por {post.author}</span>
          <span>•</span>
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("es-ES", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        </div>
        <div className="card-tags">
          {post.tags.map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      </header>

      <div className="post-content">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>

      <section className="comments-section">
        <h2>Comentarios</h2>
        <CommentForm postSlug={slug} />
        <Suspense
          fallback={
            <div>
              <div className="skeleton skeleton-comment" />
              <div className="skeleton skeleton-comment" />
              <div className="skeleton skeleton-comment" />
              <p className="text-muted text-center mt-2">
                Cargando comentarios...
              </p>
            </div>
          }
        >
          <CommentsSection postSlug={slug} />
        </Suspense>
      </section>
    </article>
  );
}

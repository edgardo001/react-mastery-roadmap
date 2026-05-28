"use client";

import { useTransition } from "react";
import type { Comment } from "@/lib/data";
import { deleteComment } from "@/app/actions/comments";

export default function CommentList({
  comments,
  postSlug,
}: {
  comments: Comment[];
  postSlug: string;
}) {
  const [isPending, startTransition] = useTransition();

  function handleDelete(id: string) {
    startTransition(async () => {
      await deleteComment(id);
    });
  }

  if (comments.length === 0) {
    return (
      <div className="empty-state">
        <p>No hay comentarios todavía. ¡Sé el primero en comentar!</p>
      </div>
    );
  }

  return (
    <div>
      {comments.map((comment) => (
        <div key={comment.id} className="comment">
          <div className="comment-header">
            <div>
              <div className="comment-author">{comment.author}</div>
              <div className="comment-date">
                {new Date(comment.date).toLocaleDateString("es-ES", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
            </div>
          </div>
          <div className="comment-content">{comment.content}</div>
          <div className="comment-actions">
            <button
              className="btn btn-danger btn-sm"
              onClick={() => handleDelete(comment.id)}
              disabled={isPending}
            >
              {isPending ? "Eliminando..." : "Eliminar"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

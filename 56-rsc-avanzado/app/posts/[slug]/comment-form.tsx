"use client";

import { useActionState, useRef } from "react";
import { useFormStatus } from "react-dom";
import { submitComment } from "@/app/actions/comments";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" className="btn btn-primary" disabled={pending}>
      {pending ? "Enviando comentario..." : "Enviar comentario"}
    </button>
  );
}

export default function CommentForm({ postSlug }: { postSlug: string }) {
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(prev: unknown, formData: FormData) {
    formData.set("postSlug", postSlug);
    const result = await submitComment(formData);
    if (result.success) {
      formRef.current?.reset();
    }
    return result;
  }

  const [state, formAction] = useActionState(handleSubmit, {
    success: "",
    error: "",
  });

  return (
    <form ref={formRef} action={formAction} style={{ marginBottom: "2rem" }}>
      {state && "success" in state && state.success && (
        <div className="form-success">{state.success}</div>
      )}

      {state && "error" in state && state.error && (
        <div className="form-error mb-2" style={{ fontSize: "0.9rem" }}>
          {state.error}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="name" className="form-label">Nombre</label>
        <input
          id="name"
          name="name"
          type="text"
          className="form-input"
          placeholder="Tu nombre"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="email" className="form-label">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          className="form-input"
          placeholder="tu@email.com"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="content" className="form-label">Comentario</label>
        <textarea
          id="content"
          name="content"
          className="form-textarea"
          placeholder="Escribe tu comentario..."
          required
        />
      </div>

      <SubmitButton />
    </form>
  );
}

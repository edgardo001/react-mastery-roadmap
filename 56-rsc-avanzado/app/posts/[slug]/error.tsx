"use client";

export default function PostError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="section text-center">
      <h1 style={{ fontSize: "1.5rem", color: "var(--error)", marginBottom: "1rem" }}>
        Error al cargar el post
      </h1>
      <p className="text-muted mb-4">
        {error.message || "Ocurrió un error inesperado. Intenta de nuevo."}
      </p>
      <button className="btn btn-primary" onClick={reset}>
        Intentar de nuevo
      </button>
    </div>
  );
}

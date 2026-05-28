"use server";

import { revalidatePath } from "next/cache";
import { addComment, deleteCommentById } from "@/lib/data";

export async function submitComment(formData: FormData) {
  const name = formData.get("name") as string | null;
  const email = formData.get("email") as string | null;
  const content = formData.get("content") as string | null;
  const postSlug = formData.get("postSlug") as string | null;

  if (!name || typeof name !== "string" || name.trim().length === 0) {
    return { error: "El nombre es requerido" };
  }

  if (!email || typeof email !== "string" || !email.includes("@")) {
    return { error: "Email inválido" };
  }

  if (!content || typeof content !== "string" || content.trim().length < 3) {
    return { error: "El comentario debe tener al menos 3 caracteres" };
  }

  if (!postSlug || typeof postSlug !== "string") {
    return { error: "Post inválido" };
  }

  await addComment({
    postSlug,
    author: name.trim(),
    email: email.trim(),
    content: content.trim(),
  });

  revalidatePath(`/posts/${postSlug}`);
  return { success: "Comentario añadido correctamente" };
}

export async function deleteComment(id: string) {
  const deleted = await deleteCommentById(id);
  if (deleted) {
    revalidatePath("/posts/[slug]");
    return { success: "Comentario eliminado" };
  }
  return { error: "No se encontró el comentario" };
}

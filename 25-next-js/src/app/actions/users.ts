'use server';
import { revalidatePath } from 'next/cache';

export const createUser = async (formData: FormData) => {
  const name = formData.get('name');
  const email = formData.get('email');
  console.log('Usuario creado (simulado):', { name, email });
  revalidatePath('/users');
};

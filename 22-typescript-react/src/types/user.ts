export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'editor';
  avatar?: string;
  createdAt: string;
}

export type UserRole = User['role'];

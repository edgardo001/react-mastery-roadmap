import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Next.js 15 App Router',
  description: 'Aprendiendo Server Components, Server Actions y Streaming',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm p-4 flex gap-4">
          <a href="/" className="text-blue-600 hover:underline">Home</a>
          <a href="/users" className="text-blue-600 hover:underline">Usuarios</a>
          <a href="/dashboard" className="text-blue-600 hover:underline">Dashboard</a>
        </nav>
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}

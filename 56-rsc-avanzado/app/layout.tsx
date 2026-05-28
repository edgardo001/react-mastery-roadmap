import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "56 - RSC Avanzado",
  description:
    "Aprende React Server Components en profundidad: Server Components, Streaming, Server Actions, Suspense y patrones avanzados.",
  openGraph: {
    title: "56 - RSC Avanzado",
    description:
      "Aprende React Server Components en profundidad: Server Components, Streaming, Server Actions, Suspense y patrones avanzados.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main className="container">{children}</main>
        <footer className="footer">
          <p>56 - RSC Avanzado &mdash; Aprendiendo React Server Components</p>
        </footer>
      </body>
    </html>
  );
}

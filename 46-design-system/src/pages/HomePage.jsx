import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

const features = [
  {
    title: 'Design Tokens',
    desc: 'Colores, tipografía, espaciado y sombras como variables centrales.',
    to: '/tokens',
  },
  {
    title: 'Componentes Accesibles',
    desc: 'Construidos sobre Radix UI primitives con ARIA, teclado y foco.',
    to: '/components',
  },
  {
    title: 'Playground',
    desc: 'Explora variantes y props en tiempo real con vista previa.',
    to: '/playground',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <section className="border-b border-slate-200 bg-gradient-to-br from-blue-50 via-white to-slate-50">
        <div className="mx-auto max-w-4xl px-4 py-24 text-center">
          <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 mb-4">
            Design System Documentation
          </span>
          <h1 className="text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Sistema de Diseño
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Un sistema de diseño enterprise construido con{' '}
            <strong className="text-slate-900">Radix UI</strong> y{' '}
            <strong className="text-slate-900">Shadcn UI</strong>.
            Componentes accesibles, tokens consistentes y una experiencia de
            desarrollo optimizada para aplicaciones React a gran escala.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link to="/components">
              <Button variant="primary" size="lg">
                Explorar Componentes
              </Button>
            </Link>
            <Link to="/playground">
              <Button variant="outline" size="lg">
                Ir al Playground
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20">
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((f) => (
            <Link
              key={f.title}
              to={f.to}
              className="group rounded-xl border border-slate-200 p-6 transition-all hover:border-blue-200 hover:shadow-md"
            >
              <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                {f.title}
              </h3>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                {f.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-4xl px-4 py-20">
          <h2 className="text-2xl font-bold text-slate-900 text-center">
            Tecnologías
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'React 19', role: 'UI Framework' },
              { name: 'Radix UI', role: 'Primitives headless' },
              { name: 'CVA', role: 'Variantes de clase' },
              { name: 'Vite', role: 'Build tool' },
            ].map((tech) => (
              <div
                key={tech.name}
                className="rounded-lg border border-slate-200 bg-white px-4 py-5 text-center"
              >
                <div className="font-semibold text-slate-900">{tech.name}</div>
                <div className="mt-1 text-xs text-slate-500">{tech.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

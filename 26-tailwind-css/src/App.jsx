import { useState } from 'react';
import clsx from 'clsx';

const Button = ({ variant = 'primary', size = 'md', children, ...props }) => {
  const base = 'rounded font-semibold transition-colors cursor-pointer';
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  };
  const sizes = { sm: 'px-2 py-1 text-sm', md: 'px-4 py-2', lg: 'px-6 py-3 text-lg' };
  return (
    <button className={clsx(base, variants[variant], sizes[size])} {...props}>
      {children}
    </button>
  );
};

const Badge = ({ variant = 'default', children }) => {
  const styles = {
    default: 'bg-gray-100 text-gray-700',
    success: 'bg-green-100 text-green-700',
    warning: 'bg-yellow-100 text-yellow-700',
    error: 'bg-red-100 text-red-700',
  };
  return <span className={clsx('inline-block px-2 py-0.5 text-xs rounded-full font-medium', styles[variant])}>{children}</span>;
};

const Alert = ({ variant = 'info', children }) => {
  const styles = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    success: 'bg-green-50 border-green-200 text-green-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    error: 'bg-red-50 border-red-200 text-red-800',
  };
  return <div className={clsx('border-l-4 p-4 rounded', styles[variant])}>{children}</div>;
};

const Card = ({ title, children, className }) => (
  <div className={clsx('bg-white rounded-xl shadow-md p-6 border border-gray-100', className)}>
    {title && <h3 className="text-lg font-semibold mb-3">{title}</h3>}
    {children}
  </div>
);

const items = [
  { id: 1, title: 'Responsive Grid', desc: '1 col móvil, 2 tablet, 3 escritorio', badge: 'success' },
  { id: 2, title: 'Dark Mode', desc: 'Toggle con variante dark de Tailwind', badge: 'warning' },
  { id: 3, title: 'clsx Variants', desc: 'Clases condicionales para componentes', badge: 'default' },
  { id: 4, title: 'Tailwind Forms', desc: 'Inputs estilizados con utilities', badge: 'info' },
  { id: 5, title: 'Flexbox & Grid', desc: 'Layouts modernos sin CSS extra', badge: 'success' },
  { id: 6, title: 'Colores y Tipografía', desc: 'Paleta completa y texto responsive', badge: 'info' },
];

const App = () => {
  const [dark, setDark] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', role: '' });

  return (
    <div className={clsx(dark && 'dark')}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-6 transition-colors">
        <div className="max-w-6xl mx-auto">
          <header className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Tailwind CSS 4</h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">Utilidades, componentes responsive y dark mode</p>
            </div>
            <Button size="sm" variant="secondary" onClick={() => setDark(d => !d)}>
              {dark ? '☀️ Light' : '🌙 Dark'}
            </Button>
          </header>

          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">Botones (variants + sizes)</h2>
            <div className="flex flex-wrap gap-3 items-center">
              <Button variant="primary" size="sm">Primary SM</Button>
              <Button variant="primary" size="md">Primary MD</Button>
              <Button variant="primary" size="lg">Primary LG</Button>
              <Button variant="secondary" size="md">Secondary</Button>
              <Button variant="danger" size="md">Danger</Button>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">Badges</h2>
            <div className="flex gap-2">
              <Badge variant="default">Default</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="error">Error</Badge>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">Alertas</h2>
            <div className="space-y-2">
              <Alert variant="info">Esto es una alerta informativa.</Alert>
              <Alert variant="success">Operación completada con éxito.</Alert>
              <Alert variant="warning">Revisa tus datos antes de continuar.</Alert>
              <Alert variant="error">Ha ocurrido un error inesperado.</Alert>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">Formulario</h2>
            <Card className="max-w-md">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Nombre</label>
                  <input
                    className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input
                    type="email"
                    className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Rol</label>
                  <select
                    className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                    value={form.role}
                    onChange={e => setForm(f => ({ ...f, role: e.target.value }))}
                  >
                    <option value="">Selecciona...</option>
                    <option value="dev">Developer</option>
                    <option value="design">Designer</option>
                    <option value="pm">PM</option>
                  </select>
                </div>
                <Button variant="primary">Enviar</Button>
              </div>
            </Card>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">Card Grid Responsive</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map(item => (
                <Card key={item.id} title={item.title}>
                  <p className="text-gray-600 dark:text-gray-300 mb-3">{item.desc}</p>
                  <Badge variant={item.badge}>{item.badge}</Badge>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default App;

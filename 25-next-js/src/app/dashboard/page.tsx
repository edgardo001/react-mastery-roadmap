import { Suspense } from 'react';

const SlowWidget = async ({ title, delay: ms }: { title: string; delay: number }) => {
  await new Promise(r => setTimeout(r, ms));
  return <div className="bg-white p-4 rounded shadow"><h2 className="font-bold">{title}</h2><p>Contenido cargado después de {ms}ms</p></div>;
};

const DashboardPage = () => (
  <section>
    <h1 className="text-2xl font-bold mb-4">Dashboard con Streaming</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Suspense fallback={<div className="bg-gray-200 p-4 rounded animate-pulse">Cargando widget rápido...</div>}>
        <SlowWidget title="Widget Rápido" delay={1000} />
      </Suspense>
      <Suspense fallback={<div className="bg-gray-200 p-4 rounded animate-pulse">Cargando widget lento...</div>}>
        <SlowWidget title="Widget Lento" delay={3000} />
      </Suspense>
    </div>
  </section>
);
export default DashboardPage;

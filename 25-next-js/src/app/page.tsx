const HomePage = () => {
  return (
    <section>
      <h1 className="text-3xl font-bold mb-4">Next.js 15 App Router</h1>
      <p className="mb-4">Server Component por defecto. Sin JavaScript del lado del cliente.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-bold">Server Components</h2>
          <p>Renderizados en servidor, cero JS enviado al cliente</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-bold">Server Actions</h2>
          <p>Mutations sin API endpoints</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-bold">Streaming</h2>
          <p>Carga progresiva con Suspense</p>
        </div>
      </div>
    </section>
  );
};
export default HomePage;

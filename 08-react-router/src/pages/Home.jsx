const Home = () => {
  return (
    <div className="page">
      <h2>Bienvenido a la App de Rutas</h2>
      <p>Esta es una demostración de React Router DOM v7 con <code>createBrowserRouter</code>.</p>

      <div className="feature-grid">
        <div className="feature-card">
          <span className="feature-icon">🗺️</span>
          <h3>Rutas Anidadas</h3>
          <p>Layout con Outlet para sidebar y header persistentes.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🎯</span>
          <h3>NavLink Activo</h3>
          <p>Estilos activos en la navegación lateral.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🔀</span>
          <h3>Redirect</h3>
          <p>Navegación programática con useNavigate.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🚫</span>
          <h3>Página 404</h3>
          <p>Ruta comodín para errores de navegación.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;

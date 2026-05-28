import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="page not-found">
      <span className="nf-code">404</span>
      <h2>Página no encontrada</h2>
      <p>La ruta que buscas no existe o ha sido movida.</p>
      <button className="back-btn" onClick={() => navigate('/')}>
        Ir al inicio
      </button>
    </div>
  );
};

export default NotFound;

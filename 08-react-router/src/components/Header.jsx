import { useLocation } from 'react-router-dom';

const routeNames = {
  '/': 'Inicio',
  '/login': 'Iniciar Sesión',
  '/dashboard': 'Dashboard',
  '/profile': 'Perfil',
};

const Header = () => {
  const { pathname } = useLocation();
  const title = routeNames[pathname] || 'React Router';

  return (
    <header className="app-header">
      <h1 className="header-title">{title}</h1>
      <p className="header-path">{pathname}</p>
    </header>
  );
};

export default Header;

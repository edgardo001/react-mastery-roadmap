const Header = ({ title = 'Título', subtitle = 'Subtítulo' }) => {
  return (
    <header className="app-header">
      <h1 className="header-title">{title}</h1>
      {subtitle && <p className="header-subtitle">{subtitle}</p>}
    </header>
  );
};

export default Header;

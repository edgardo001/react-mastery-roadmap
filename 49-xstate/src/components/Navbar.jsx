import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();
  const links = [
    { to: "/", label: "Inicio" },
    { to: "/traffic-light", label: "Semáforo" },
    { to: "/auth-flow", label: "Auth" },
    { to: "/checkout", label: "Checkout" },
  ];
  return (
    <nav className="navbar">
      <span className="navbar-brand">49 - XState</span>
      <div className="navbar-links">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={pathname === l.to ? "nav-link active" : "nav-link"}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

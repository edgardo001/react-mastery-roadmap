import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">GraphQL</Link>
      <div className="navbar-links">
        <Link to="/users">Usuarios</Link>
        <Link to="/posts">Posts</Link>
        <Link to="/create-post">Crear Post</Link>
        <Link to="/tasks">Tareas</Link>
      </div>
    </nav>
  )
}

export default Navbar

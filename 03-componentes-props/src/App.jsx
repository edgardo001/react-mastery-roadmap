import Header from './components/Header';
import Card from './components/Card';
import Button from './components/Button';
import UserCard from './components/UserCard';
import List from './components/List';

const usuarios = [
  { id: 1, name: 'Ana García', email: 'ana@email.com' },
  { id: 2, name: 'Carlos López', email: 'carlos@email.com' },
  { id: 3, name: 'María Rodríguez', email: 'maria@email.com' },
];

const tecnologias = [
  { id: 1, nombre: 'React', nivel: 'Avanzado' },
  { id: 2, nombre: 'JavaScript', nivel: 'Avanzado' },
  { id: 3, nombre: 'TypeScript', nivel: 'Intermedio' },
  { id: 4, nombre: 'Node.js', nivel: 'Intermedio' },
  { id: 5, nombre: 'CSS', nivel: 'Avanzado' },
];

const App = () => {
  return (
    <div className="app">
      <Header title="Componentes y Props" subtitle="Composición, props default, children, render props" />

      <section className="section">
        <h2>Card con children</h2>
        <Card>
          <h3>¡Bienvenido!</h3>
          <p>Este contenido se pasa como <code>children</code> al componente Card.</p>
          <Button text="Entendido" variant="primary" onClick={() => alert('Click!')} />
        </Card>
      </section>

      <section className="section">
        <h2>UserCard (props de objeto)</h2>
        <div className="user-grid">
          {usuarios.map(u => (
            <UserCard key={u.id} name={u.name} email={u.email} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Botones con variantes</h2>
        <div className="button-row">
          <Button text="Primary" variant="primary" />
          <Button text="Secondary" variant="secondary" />
          <Button text="Danger" variant="danger" />
          <Button text="Success" variant="success" />
          <Button text="Disabled" variant="primary" disabled />
        </div>
      </section>

      <section className="section">
        <h2>Lista con render prop</h2>
        <List
          items={tecnologias}
          renderItem={(item) => (
            <div className="tech-item">
              <span className="tech-name">{item.nombre}</span>
              <span className="tech-level">{item.nivel}</span>
            </div>
          )}
        />
      </section>
    </div>
  );
};

export default App;

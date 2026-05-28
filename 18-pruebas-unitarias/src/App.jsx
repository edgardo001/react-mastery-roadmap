import Button from './components/Button';
import Counter from './components/Counter';
import LoginForm from './components/LoginForm';

export default function App() {
  function handleLogin(data) {
    alert(`Login: ${JSON.stringify(data)}`);
  }

  return (
    <div className="container">
      <h1>Pruebas Unitarias</h1>
      <p className="subtitle">Componentes diseñados para ser probados con Vitest + Testing Library</p>
      <div className="demo-grid">
        <div className="card">
          <h2>Button</h2>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="success">Success</Button>
            <Button disabled>Disabled</Button>
          </div>
        </div>
        <div className="card">
          <h2>Counter</h2>
          <Counter initialValue={0} />
        </div>
        <div className="card">
          <h2>LoginForm</h2>
          <LoginForm onSubmit={handleLogin} />
        </div>
      </div>
    </div>
  );
}

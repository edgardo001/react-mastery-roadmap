import RegistrationForm from './components/RegistrationForm';
import LoginForm from './components/LoginForm';

const App = () => {
  return (
    <div className="app">
      <h1 className="title">Formularios</h1>
      <p className="subtitle">React Hook Form + Zod + Estados de envío</p>

      <div className="grid-2">
        <RegistrationForm />
        <LoginForm />
      </div>
    </div>
  );
};

export default App;

import { useState } from 'react';

export default function LoginForm({ onSubmit }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  function validate() {
    const errs = {};
    if (!email) errs.email = 'Email requerido';
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'Email inválido';
    if (!password) errs.password = 'Contraseña requerida';
    else if (password.length < 6) errs.password = 'Mínimo 6 caracteres';
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      onSubmit?.({ email, password });
    }
  }

  return (
    <form onSubmit={handleSubmit} data-testid="login-form">
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} data-testid="email-input" />
        {errors.email && <div className="error" data-testid="email-error">{errors.email}</div>}
      </div>
      <div className="field">
        <label htmlFor="password">Contraseña</label>
        <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} data-testid="password-input" />
        {errors.password && <div className="error" data-testid="password-error">{errors.password}</div>}
      </div>
      <button type="submit" className="btn btn-primary" data-testid="submit-btn">Iniciar Sesión</button>
    </form>
  );
}

import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export default function Register() {
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { register, user } = useAuth();
  const navigate = useNavigate();

  if (user) return <Navigate to="/dashboard" replace />;

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirm) {
      setError('Las contraseñas no coinciden');
      return;
    }
    if (form.password.length < 4) {
      setError('La contraseña debe tener al menos 4 caracteres');
      return;
    }

    setSubmitting(true);
    try {
      await register(form.name, form.username, form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-form">
        <div className="card">
          <h2 style={{ textAlign: 'center' }}>Crear Cuenta</h2>
          <form onSubmit={handleSubmit}>
            {error && <div className="error-msg">{error}</div>}
            <input name="name" placeholder="Nombre completo" value={form.name} onChange={handleChange} required />
            <input name="username" placeholder="Usuario" value={form.username} onChange={handleChange} required />
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
            <input name="password" type="password" placeholder="Contraseña" value={form.password} onChange={handleChange} required minLength={4} />
            <input name="confirm" type="password" placeholder="Confirmar contraseña" value={form.confirm} onChange={handleChange} required />
            <button className="btn" type="submit" disabled={submitting}>
              {submitting ? 'Registrando...' : 'Crear Cuenta'}
            </button>
          </form>
          <div className="form-footer">
            <span className="text-muted">¿Ya tienes cuenta? </span>
            <a href="/login">Inicia sesión</a>
          </div>
        </div>
      </div>
    </div>
  );
}

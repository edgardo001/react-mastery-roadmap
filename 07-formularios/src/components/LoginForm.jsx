import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';

const loginSchema = z.object({
  email: z.string().email('Correo inválido'),
  password: z.string().min(1, 'La contraseña es obligatoria'),
});

const LoginForm = () => {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    setSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Login exitoso:', data);
    setSubmitting(false);
    setSuccess(true);
    reset();
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="component-card">
      <h3>🔐 Inicio de Sesión</h3>

      {success && (
        <div className="success-message">✅ ¡Sesión iniciada correctamente!</div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="form">
        <div className="form-group">
          <label>Email</label>
          <input {...register('email')} type="email" placeholder="email@ejemplo.com" className="form-input" />
          {errors.email && <span className="form-error">{errors.email.message}</span>}
        </div>

        <div className="form-group">
          <label>Contraseña</label>
          <input {...register('password')} type="password" placeholder="Tu contraseña" className="form-input" />
          {errors.password && <span className="form-error">{errors.password.message}</span>}
        </div>

        <button type="submit" className="submit-btn" disabled={submitting}>
          {submitting ? 'Iniciando sesión...' : 'Iniciar Sesión'}
        </button>
      </form>
    </div>
  );
};

export default LoginForm;

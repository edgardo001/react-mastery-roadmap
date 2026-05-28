import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';

const registrationSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Correo electrónico inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  confirmPassword: z.string(),
  country: z.string().min(1, 'Selecciona un país'),
  terms: z.literal(true, { errorMap: () => ({ message: 'Debes aceptar los términos' }) }),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword'],
});

const RegistrationForm = () => {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      country: '',
      terms: false,
    },
  });

  const onSubmit = async (data) => {
    setSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('Registro exitoso:', data);
    setSubmitting(false);
    setSuccess(true);
    reset();
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="component-card">
      <h3>📝 Formulario de Registro</h3>
      <p className="form-subtitle">React Hook Form + Zod + Simulación API</p>

      {success && (
        <div className="success-message">
          ✅ ¡Registro completado con éxito!
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="form">
        <div className="form-group">
          <label>Nombre</label>
          <input {...register('name')} placeholder="Tu nombre" className="form-input" />
          {errors.name && <span className="form-error">{errors.name.message}</span>}
        </div>

        <div className="form-group">
          <label>Email</label>
          <input {...register('email')} type="email" placeholder="email@ejemplo.com" className="form-input" />
          {errors.email && <span className="form-error">{errors.email.message}</span>}
        </div>

        <div className="form-group">
          <label>Contraseña</label>
          <input {...register('password')} type="password" placeholder="Mínimo 6 caracteres" className="form-input" />
          {errors.password && <span className="form-error">{errors.password.message}</span>}
        </div>

        <div className="form-group">
          <label>Confirmar Contraseña</label>
          <input {...register('confirmPassword')} type="password" placeholder="Repite la contraseña" className="form-input" />
          {errors.confirmPassword && <span className="form-error">{errors.confirmPassword.message}</span>}
        </div>

        <div className="form-group">
          <label>País</label>
          <select {...register('country')} className="form-input">
            <option value="">Selecciona un país...</option>
            <option value="AR">Argentina</option>
            <option value="BO">Bolivia</option>
            <option value="CL">Chile</option>
            <option value="CO">Colombia</option>
            <option value="CR">Costa Rica</option>
            <option value="CU">Cuba</option>
            <option value="EC">Ecuador</option>
            <option value="ES">España</option>
            <option value="MX">México</option>
            <option value="PE">Perú</option>
            <option value="UY">Uruguay</option>
            <option value="VE">Venezuela</option>
          </select>
          {errors.country && <span className="form-error">{errors.country.message}</span>}
        </div>

        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input {...register('terms')} type="checkbox" />
            <span>Acepto los términos y condiciones</span>
          </label>
          {errors.terms && <span className="form-error">{errors.terms.message}</span>}
        </div>

        <button type="submit" className="submit-btn" disabled={submitting}>
          {submitting ? 'Enviando...' : 'Registrarse'}
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;

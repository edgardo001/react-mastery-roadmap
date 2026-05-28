import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import LoginForm from '../components/LoginForm';

describe('LoginForm', () => {
  it('renderiza los campos del formulario', () => {
    render(<LoginForm />);
    expect(screen.getByTestId('email-input')).toBeInTheDocument();
    expect(screen.getByTestId('password-input')).toBeInTheDocument();
    expect(screen.getByTestId('submit-btn')).toBeInTheDocument();
  });

  it('valida campos vacíos', async () => {
    render(<LoginForm />);
    await userEvent.click(screen.getByTestId('submit-btn'));
    expect(screen.getByTestId('email-error')).toHaveTextContent('Email requerido');
    expect(screen.getByTestId('password-error')).toHaveTextContent('Contraseña requerida');
  });

  it('valida formato de email', async () => {
    render(<LoginForm />);
    await userEvent.type(screen.getByTestId('email-input'), 'invalido');
    await userEvent.type(screen.getByTestId('password-input'), '123456');
    await userEvent.click(screen.getByTestId('submit-btn'));
    expect(screen.getByTestId('email-error')).toHaveTextContent('Email inválido');
  });

  it('valida longitud mínima de contraseña', async () => {
    render(<LoginForm />);
    await userEvent.type(screen.getByTestId('email-input'), 'test@test.com');
    await userEvent.type(screen.getByTestId('password-input'), 'abc');
    await userEvent.click(screen.getByTestId('submit-btn'));
    expect(screen.getByTestId('password-error')).toHaveTextContent('Mínimo 6 caracteres');
  });

  it('envía datos correctos', async () => {
    const onSubmit = vi.fn();
    render(<LoginForm onSubmit={onSubmit} />);
    await userEvent.type(screen.getByTestId('email-input'), 'user@example.com');
    await userEvent.type(screen.getByTestId('password-input'), '123456');
    await userEvent.click(screen.getByTestId('submit-btn'));
    expect(onSubmit).toHaveBeenCalledWith({ email: 'user@example.com', password: '123456' });
  });
});

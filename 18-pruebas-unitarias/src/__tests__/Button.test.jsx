import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import Button from '../components/Button';

describe('Button', () => {
  it('renderiza el texto correcto', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('dispara onClick al hacer clic', async () => {
    const handler = vi.fn();
    render(<Button onClick={handler}>Click</Button>);
    await userEvent.click(screen.getByText('Click'));
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it('no dispara onClick cuando está disabled', async () => {
    const handler = vi.fn();
    render(<Button onClick={handler} disabled>Click</Button>);
    await userEvent.click(screen.getByText('Click'));
    expect(handler).not.toHaveBeenCalled();
  });

  it('aplica la variante correcta', () => {
    const { rerender } = render(<Button variant="primary">Btn</Button>);
    expect(screen.getByText('Btn')).toHaveClass('btn-primary');
    rerender(<Button variant="danger">Btn</Button>);
    expect(screen.getByText('Btn')).toHaveClass('btn-danger');
  });
});

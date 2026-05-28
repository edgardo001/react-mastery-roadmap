import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import Counter from '../components/Counter';

describe('Counter', () => {
  it('muestra el valor inicial por defecto', () => {
    render(<Counter />);
    expect(screen.getByTestId('counter-value')).toHaveTextContent('0');
  });

  it('muestra el valor inicial personalizado', () => {
    render(<Counter initialValue={10} />);
    expect(screen.getByTestId('counter-value')).toHaveTextContent('10');
  });

  it('incrementa el valor', async () => {
    render(<Counter />);
    await userEvent.click(screen.getByTestId('increment'));
    expect(screen.getByTestId('counter-value')).toHaveTextContent('1');
  });

  it('decrementa el valor', async () => {
    render(<Counter initialValue={5} />);
    await userEvent.click(screen.getByTestId('decrement'));
    expect(screen.getByTestId('counter-value')).toHaveTextContent('4');
  });

  it('resetea el valor a 0', async () => {
    render(<Counter initialValue={10} />);
    await userEvent.click(screen.getByTestId('reset'));
    expect(screen.getByTestId('counter-value')).toHaveTextContent('0');
  });
});

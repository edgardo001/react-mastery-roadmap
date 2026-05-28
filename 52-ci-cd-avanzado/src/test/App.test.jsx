import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from '../App';

test('renders CI/CD heading', () => {
  render(<BrowserRouter><App /></BrowserRouter>);
  expect(screen.getByText(/CI.CD/i)).toBeInTheDocument();
});

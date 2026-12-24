import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Mobile Market Alerts landing page', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /mobile market alerts/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: /get alerts/i }),
  ).toHaveAttribute('href', '#form');
});

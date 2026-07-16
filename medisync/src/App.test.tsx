import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the landing page hero', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Healthcare,\s*Connected\./i);
});

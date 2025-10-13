import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '@/App';

describe('App', () => {
  it('renders Hello World heading', () => {
    render(<App />);
    const heading = screen.getByText(/Hello World/i);
    expect(heading).toBeInTheDocument();
  });

  it('renders welcome message', () => {
    render(<App />);
    const message = screen.getByText(/Welcome to Vite \+ React \+ Biome \+ Tailwind!/i);
    expect(message).toBeInTheDocument();
  });

  it('renders three feature cards', () => {
    render(<App />);
    expect(screen.getByText('Vite')).toBeInTheDocument();
    expect(screen.getByText('React 19')).toBeInTheDocument();
    expect(screen.getByText('Tailwind')).toBeInTheDocument();
  });
});

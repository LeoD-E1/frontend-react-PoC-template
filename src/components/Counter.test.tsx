import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Counter from './Counter';

describe('Counter component test suite', () => {
  beforeEach(() => {
    render(<Counter />);
  });

  it('should render the Counter component', () => {
    const countElement = screen.getByText(/Count:/i);
    expect(countElement).toBeInTheDocument();
  });

  it('should display initial count as 0', () => {
    const countElement = screen.getByText(/Count: 0/i);
    expect(countElement).toBeInTheDocument();
  });

  it('should increment count when button is clicked', () => {
    const buttonElement = screen.getByRole('button', { name: /Increment/i });
    fireEvent.click(buttonElement);
    const countElement = screen.getByText(/Count: 1/i);
    expect(countElement).toBeInTheDocument();
  });

  it('should increment count multiple times', () => {
    const buttonElement = screen.getByRole('button', { name: /Increment/i });
    fireEvent.click(buttonElement);
    fireEvent.click(buttonElement);
    const countElement = screen.getByText(/Count: 2/i);
    expect(countElement).toBeInTheDocument();
  });

  it('should decrement count when button is clicked', () => {
    const buttonElementInc = screen.getByRole('button', { name: /Increment/i });
    fireEvent.click(buttonElementInc);
    const buttonElementDec = screen.getByRole('button', { name: /Decrement/i });
    fireEvent.click(buttonElementDec);
    const countElement = screen.getByText(/Count: 0/i);
    expect(countElement).toBeInTheDocument();
  });

  it('should decrement count multiple times', () => {
    const buttonElementInc = screen.getByRole('button', { name: /Increment/i });
    fireEvent.click(buttonElementInc);
    fireEvent.click(buttonElementInc);
    fireEvent.click(buttonElementInc);
    const buttonElementDec = screen.getByRole('button', { name: /Decrement/i });
    fireEvent.click(buttonElementDec);
    fireEvent.click(buttonElementDec);
    const countElement = screen.getByText(/Count: 1/i);
    expect(countElement).toBeInTheDocument();
  });

  it('should not decrement count below zero', () => {
    const buttonElement = screen.getByRole('button', { name: /Decrement/i });
    fireEvent.click(buttonElement);
    fireEvent.click(buttonElement);
    const countElement = screen.getByText(/Count: 0/i);
    expect(countElement).toBeInTheDocument();
  });
});

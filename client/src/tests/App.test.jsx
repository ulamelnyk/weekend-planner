import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Provider } from 'react-redux';
import { store } from '../store/store';
import App from '../App';

describe('App Component', () => {
  it('renders main heading and mood buttons', () => {
    render(
      <Provider store={store}>
        <App />
      </Provider>
    );

    expect(screen.getByText(/Weekend Planner/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Lazy/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Active/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Adventurous/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Generate Plan/i })).toBeInTheDocument();
  });
});
// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders speechtotexttoolkit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/speechtotexttoolkit/i);
    expect(titleElement).toBeInTheDocument();
});

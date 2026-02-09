import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import React from 'react';

// Basic component for testing setup
const Hello = () => <h1>Election Admin Dashboard</h1>;

describe('Election Admin Setup Test', () => {
    it('should render the header correctly', () => {
        render(<Hello />);
        expect(screen.getByText('Election Admin Dashboard')).toBeInTheDocument();
    });
});

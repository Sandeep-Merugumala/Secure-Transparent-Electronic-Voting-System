import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import React from 'react';

const Hello = () => <h1>Election Observer Portal</h1>;

describe('Observer Portal Setup Test', () => {
    it('should render the header correctly', () => {
        render(<Hello />);
        expect(screen.getByText('Election Observer Portal')).toBeInTheDocument();
    });
});

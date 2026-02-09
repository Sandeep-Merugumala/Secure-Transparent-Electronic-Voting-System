import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import React from 'react';

const Hello = () => <h1>Secure Voter Portal</h1>;

describe('Voter Portal Setup Test', () => {
    it('should render the header correctly', () => {
        render(<Hello />);
        expect(screen.getByText('Secure Voter Portal')).toBeInTheDocument();
    });
});

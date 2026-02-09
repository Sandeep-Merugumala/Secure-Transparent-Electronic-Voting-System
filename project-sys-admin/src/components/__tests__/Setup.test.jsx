import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import React from 'react';

const Hello = () => <h1>System Administration</h1>;

describe('Sys-Admin Setup Test', () => {
    it('should render the header correctly', () => {
        render(<Hello />);
        expect(screen.getByText('System Administration')).toBeInTheDocument();
    });
});

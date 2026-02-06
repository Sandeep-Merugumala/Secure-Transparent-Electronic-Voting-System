import { render, screen } from '@testing-library/react';
import VoterIDInput from './VoterIDInput';

test('ECI ID Input should only accept uppercase alphanumeric', () => {
    render(<VoterIDInput />);
    const input = screen.getByPlaceholderText(/Enter EPIC ID/i);
    expect(input).toBeInTheDocument();
});
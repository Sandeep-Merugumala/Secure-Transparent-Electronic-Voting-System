import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Cleans up the DOM after every test to prevent memory leaks
afterEach(() => {
    cleanup();
});
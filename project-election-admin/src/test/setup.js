import { Window } from 'happy-dom';
import { expect, afterEach, vi } from 'vitest';
import * as matchers from '@testing-library/jest-dom/matchers';
import { TextEncoder, TextDecoder } from 'util';

// 1. Initialize Happy DOM
const window = new Window({ url: 'http://localhost/' });
const document = window.document;

// 2. Mock Globals
global.window = window;
global.document = document;
global.navigator = window.navigator;
global.HTMLElement = window.HTMLElement;
global.Node = window.Node;
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

// 3. Mock window.location properties specifically
Object.defineProperty(window, 'location', {
    value: {
        ...window.location,
        hostname: 'localhost',
        href: 'http://localhost/',
        origin: 'http://localhost'
    },
    writable: true
});

// 4. Mock localStorage
const localStorageMock = (() => {
    let store = {};
    return {
        getItem: (key) => store[key] || null,
        setItem: (key, value) => { store[key] = value.toString(); },
        clear: () => { store = {}; },
        removeItem: (key) => { delete store[key]; },
        length: 0,
        key: (i) => null
    };
})();
global.localStorage = localStorageMock;

// 5. Extend Vitest with Jest-DOM matchers
expect.extend(matchers);

// 6. Cleanup after each test
afterEach(() => {
    document.body.innerHTML = '';
});

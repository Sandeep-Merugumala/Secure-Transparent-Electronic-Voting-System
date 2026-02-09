import { Window } from 'happy-dom';
import { expect, afterEach, vi } from 'vitest';
import * as matchers from '@testing-library/jest-dom/matchers';

const window = new Window();
const document = window.document;

global.window = window;
global.document = document;
global.navigator = window.navigator;
global.HTMLElement = window.HTMLElement;
global.Node = window.Node;

expect.extend(matchers);

afterEach(() => {
    document.body.innerHTML = '';
});

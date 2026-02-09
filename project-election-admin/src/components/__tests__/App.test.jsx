import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import App from '../../App';

// 1. Mock External Dependencies
vi.mock('lucide-react', () => ({
    Shield: () => <div data-testid="icon-shield" />,
    Lock: () => <div data-testid="icon-lock" />,
    MapPin: () => <div data-testid="icon-mappin" />,
    Activity: () => <div data-testid="icon-activity" />,
    FileText: () => <div data-testid="icon-filetext" />,
    Eye: () => <div data-testid="icon-eye" />,
    EyeOff: () => <div data-testid="icon-eyeoff" />,
    Users: () => <div data-testid="icon-users" />,
    Settings: () => <div data-testid="icon-settings" />,
    LogOut: () => <div data-testid="icon-logout" />,
    ChevronRight: () => <div data-testid="icon-chevron" />,
    BarChart: () => <div data-testid="icon-barchart" />,
    PieChart: () => <div data-testid="icon-piechart" />,
    AlertCircle: () => <div data-testid="icon-alert" />,
    CheckCircle: () => <div data-testid="icon-check" />,
    Map: () => <div data-testid="icon-map" />,
    UserPlus: () => <div data-testid="icon-userplus" />,
    UserCheck: () => <div data-testid="icon-usercheck" />,
    PlayCircle: () => <div data-testid="icon-playcircle" />,
    StopCircle: () => <div data-testid="icon-stopcircle" />
}));

vi.mock('../../assets/logo.png', () => ({
    default: 'mock-logo.png'
}));

// Mock window.location for hostname
Object.defineProperty(window, 'location', {
    value: {
        hostname: 'localhost'
    },
    writable: true
});

global.fetch = vi.fn();

describe('Election Admin Frontend Integration', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();

        fetch.mockImplementation(async (url) => {
            return {
                ok: true,
                json: async () => ({ success: true, phase: 'PRE_POLL', is_kill_switch_active: false })
            };
        });
    });

    afterEach(() => {
        cleanup();
    });

    it('should render Login page by default', () => {
        render(
            <MemoryRouter initialEntries={['/']}>
                <App />
            </MemoryRouter>
        );
        expect(screen.getByRole('heading', { name: /Officer Login/i })).toBeInTheDocument();
    });

    it('should show error on failed login', async () => {
        fetch.mockImplementationOnce(async (url) => {
            if (url.includes('/admin/login')) {
                return {
                    ok: true,
                    json: async () => ({ success: false, error: 'Invalid credentials' }),
                };
            }
            return { ok: true, json: async () => ({}) };
        });

        render(
            <MemoryRouter initialEntries={['/']}>
                <App />
            </MemoryRouter>
        );

        fireEvent.change(screen.getByLabelText(/Username/i), { target: { value: 'wronguser' } });
        fireEvent.change(screen.getByLabelText(/Password/i), { target: { value: 'wrongpass' } });
        fireEvent.click(screen.getByRole('button', { name: /Access Dashboard/i }));

        await waitFor(() => {
            expect(screen.getByText(/Invalid credentials/i)).toBeInTheDocument();
        });
    });

    it('should navigate to dashboard on successful login', async () => {
        const mockAdmin = { id: 1, username: 'admin', role: 'PRE_POLL', name: 'Test Admin' };

        fetch.mockImplementation(async (url) => {
            if (url.includes('/admin/login')) {
                return {
                    ok: true,
                    json: async () => ({ success: true, admin: mockAdmin }),
                };
            }
            return {
                ok: true,
                json: async () => ({ success: true, phase: 'PRE_POLL', is_kill_switch_active: false })
            };
        });

        render(
            <MemoryRouter initialEntries={['/']}>
                <App />
            </MemoryRouter>
        );

        fireEvent.change(screen.getByLabelText(/Username/i), { target: { value: 'admin' } });
        fireEvent.change(screen.getByLabelText(/Password/i), { target: { value: 'password123' } });
        fireEvent.click(screen.getByRole('button', { name: /Access Dashboard/i }));

        await waitFor(() => {
            expect(localStorage.getItem('admin_token')).not.toBeNull();
            expect(screen.getByText(/Admin Console/i)).toBeInTheDocument();
            expect(screen.getByText(/Officer:/i)).toBeInTheDocument();
            expect(screen.getByText(/Test Admin/i)).toBeInTheDocument();
        }, { timeout: 3000 });
    });

    it('should allow navigation to register page', async () => {
        render(
            <MemoryRouter initialEntries={['/']}>
                <App />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText(/Create Account/i));

        const heading = await screen.findByRole('heading', { name: /Admin Officer Registration/i });
        expect(heading).toBeInTheDocument();
    });
});

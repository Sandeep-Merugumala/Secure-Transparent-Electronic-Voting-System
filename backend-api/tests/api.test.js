import { describe, it, expect, beforeAll } from 'vitest';
import request from 'supertest';
import app from '../app';

describe('Backend API Integration Tests', () => {

    describe('Public Routes', () => {
        it('GET / should return health check message', async () => {
            const res = await request(app).get('/');
            expect(res.status).toBe(200);
            expect(res.body.message).toContain('SecureVote Backend API');
        });

        it('GET /api/election/status should return election status', async () => {
            const res = await request(app).get('/api/election/status');
            expect(res.status).toBe(200);
            expect(res.body).toHaveProperty('phase');
        });
    });

    describe('Voter Routes', () => {
        it('POST /api/registration/validate should fail with invalid aadhaar', async () => {
            const res = await request(app)
                .post('/api/registration/validate')
                .send({ aadhaar: '000000000000', phone: '0000000000' });

            expect(res.status).toBe(404);
            expect(res.body.error).toContain('Identity not found');
        });
    });

    describe('Admin Routes', () => {
        it('POST /api/admin/login should fail with wrong credentials', async () => {
            const res = await request(app)
                .post('/api/admin/login')
                .send({ username: 'fakeadmin', password: 'wrongpassword', role: 'OFFICER' });

            expect(res.status).toBe(401);
            expect(res.body.error).toBe('Invalid credentials');
        });
    });
});

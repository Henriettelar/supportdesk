import { beforeEach, describe, expect, it, vi } from 'vitest';
import express from 'express';
import request from 'supertest';

vi.mock('../services/ticketService.js', () => ({
    createTicket: vi.fn(async (ticket) => ({ _id: 'ticket-id', ...ticket }))
}));

import { createTicket } from '../services/ticketService.js';
import ticketRouter from '../routes/ticketRouter.js';
import { errorHandler } from '../middlewares/errorHandler.js';
import { validateId } from '../middlewares/validateId.js';

const app = express();
app.use(express.json());
app.use('/api/ticket', ticketRouter);
app.use(errorHandler);

describe('POST /api/ticket/create', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('validates and saves a ticket with its required fields', async () => {
        const ticket = {
            title: 'Cannot sign in',
            priority: 'høj',
            description: 'The sign-in page returns an error.'
        };

        const response = await request(app)
            .post('/api/ticket/create')
            .send(ticket);

        expect(response.status).toBe(201);
        expect(response.body).toEqual({ _id: 'ticket-id', ...ticket, priority: 'Høj' , status: 'Ledig'});
        expect(createTicket).toHaveBeenCalledWith({ ...ticket, priority: 'Høj' });
    });

    it('rejects tickets with missing fields or unsupported priorities', async () => {
        const response = await request(app)
            .post('/api/ticket/create')
            .send({ title: 'Cannot sign in', priority: 'Urgent' });

        expect(response.status).toBe(400);
        expect(response.body.error).toBeTruthy();
        expect(createTicket).not.toHaveBeenCalled();
    });
});

describe('ticket ID validation', () => {
    it('accepts a 24-character hexadecimal ticket ID', () => {
        const next = vi.fn();

        validateId(
            { params: { ticketId: '6b1a79cfd2805b4950bc0814' } },
            {},
            next
        );

        expect(next).toHaveBeenCalledOnce();
    });

    it('rejects IDs that are not 24 hexadecimal characters', async () => {
        const response = await request(app).get('/api/ticket/not-a-valid-id');

        expect(response.status).toBe(400);
        expect(response.body.error).toBe('Invalid ticket ID');
    });
});

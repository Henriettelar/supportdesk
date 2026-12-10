import { describe, expect, it, vi } from 'vitest';

vi.mock('../repositories/ticketRepository.js', () => ({
    updateTicket: vi.fn()
}));

import * as ticketRepository from '../repositories/ticketRepository.js';
import { updateTicket } from '../services/ticketService.js';

describe('updateTicket', () => {
    it('does not allow general updates to change assignment or status fields', async () => {
        await expect(updateTicket('ticket-id', {
            employee: 'employee-id',
            status: 'Ledig'
        })).rejects.toMatchObject({
            status: 400
        });

        expect(ticketRepository.updateTicket).not.toHaveBeenCalled();
    });

    it('allows the assignment flow to finish only an assigned ticket', async () => {
        const finishedTicket = { _id: 'ticket-id', status: 'Afsluttet' };
        ticketRepository.updateTicket.mockResolvedValue(finishedTicket);

        await expect(updateTicket(
            'ticket-id',
            { status: 'Afsluttet' },
            { allowStatusTransition: true }
        )).resolves.toBe(finishedTicket);
        expect(ticketRepository.updateTicket).toHaveBeenCalledWith(
            'ticket-id',
            { status: 'Afsluttet' },
            { expectedStatus: 'Overtaget' }
        );
    });

    it('does not allow status changes outside the finish flow', async () => {
        await expect(updateTicket('ticket-id', { status: 'Afsluttet' })).rejects.toMatchObject({
            status: 400
        });

        expect(ticketRepository.updateTicket).not.toHaveBeenCalled();
    });
});

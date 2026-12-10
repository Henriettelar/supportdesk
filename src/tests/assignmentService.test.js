import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../repositories/employeeRepository.js', () => ({
    getEmployeeById: vi.fn()
}));
vi.mock('../services/ticketService.js', () => ({
    assignAvailableTicket: vi.fn(),
    getTicketById: vi.fn(),
    updateTicket: vi.fn()
}));

import * as employeeRepository from '../repositories/employeeRepository.js';
import * as ticketService from '../services/ticketService.js';
import { assignTicket, finishTicket } from '../services/assignmentService.js';

describe('assignTicket', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('assigns the found employee to the ticket and updates its status', async () => {
        const employee = { _id: 'employee-id' };
        const ticket = { _id: 'ticket-id', employee: employee._id, status: 'Overtaget' };
        employeeRepository.getEmployeeById.mockResolvedValue(employee);
        ticketService.assignAvailableTicket.mockResolvedValue(ticket);

        await expect(assignTicket('ticket-id', employee._id)).resolves.toBe(ticket);
        expect(ticketService.assignAvailableTicket).toHaveBeenCalledWith('ticket-id', employee._id);
    });

    it('returns an error when the employee does not exist', async () => {
        employeeRepository.getEmployeeById.mockResolvedValue(null);

        await expect(assignTicket('ticket-id', 'missing-employee')).rejects.toMatchObject({
            status: 404,
            message: 'Medarbejderen blev ikke fundet'
        });
        expect(ticketService.assignAvailableTicket).not.toHaveBeenCalled();
    });

    it('returns an error when the ticket does not exist', async () => {
        employeeRepository.getEmployeeById.mockResolvedValue({ _id: 'employee-id' });
        ticketService.assignAvailableTicket.mockResolvedValue(null);
        ticketService.getTicketById.mockResolvedValue(null);

        await expect(assignTicket('missing-ticket', 'employee-id')).rejects.toMatchObject({
            status: 404,
            message: 'Supportsagen blev ikke fundet'
        });
    });

    describe('finishTicket', () => {
        beforeEach(() => {
            vi.clearAllMocks();
        });

        it('sets the ticket status to Afsluttet without requiring an employee ID', async () => {
            const ticket = { _id: 'ticket-id', status: 'Overtaget' };
            const finishedTicket = { ...ticket, status: 'Afsluttet' };
            ticketService.getTicketById.mockResolvedValue(ticket);
            ticketService.updateTicket.mockResolvedValue(finishedTicket);

            await expect(finishTicket('ticket-id')).resolves.toBe(finishedTicket);
            expect(ticketService.updateTicket).toHaveBeenCalledWith(
                'ticket-id',
                { status: 'Afsluttet' },
                { allowStatusTransition: true }
            );
        });

        it('rejects finishing a ticket that is not currently taken over', async () => {
            ticketService.getTicketById.mockResolvedValue({
                _id: 'ticket-id',
                status: 'Ledig'
            });

            await expect(finishTicket('ticket-id')).rejects.toMatchObject({
                status: 400
            });
            expect(ticketService.updateTicket).not.toHaveBeenCalled();
        });
    });

    it('rejects a ticket that is no longer available', async () => {
        employeeRepository.getEmployeeById.mockResolvedValue({ _id: 'employee-id' });
        ticketService.assignAvailableTicket.mockResolvedValue(null);
        ticketService.getTicketById.mockResolvedValue({
            _id: 'ticket-id',
            employee: 'another-employee',
            status: 'Overtaget'
        });

        await expect(assignTicket('ticket-id', 'employee-id')).rejects.toMatchObject({
            status: 409,
            message: 'Supportsagen er ikke ledig og kan ikke overtages'
        });
    });
});

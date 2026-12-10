import * as employeeRepository from '../repositories/employeeRepository.js';
import * as ticketService from './ticketService.js';

export async function assignTicket(ticketId, employeeId) {
    const employee = await employeeRepository.getEmployeeById(employeeId);
    if (!employee) {
        const error = new Error('Medarbejderen blev ikke fundet');
        error.status = 404;
        throw error;
    }

    const ticket = await ticketService.assignAvailableTicket(ticketId, employee._id);
    if (!ticket) {
        const existingTicket = await ticketService.getTicketById(ticketId);
        if (existingTicket) {
            const error = new Error('Supportsagen er allerede optaget og kan ikke overtages');
            error.status = 409;
            throw error;
        }

        const error = new Error('Supportsagen blev ikke fundet');
        error.status = 404;
        throw error;
    }

    return ticket;
}

export async function finishTicket(ticketId) {
    const ticket = await ticketService.getTicketById(ticketId);
    if (!ticket) {
        const error = new Error('Supportsag findes ikke');
        error.status = 404;
        throw error;
    }

    if (ticket.status === 'Ledig') {
        const error = new Error('Supportsag er ikke startet endnu');
        error.status = 400;
        throw error;
    }
    if (ticket.status === 'Afsluttet') {
        const error = new Error('Supportsag er allerede færdig');
        error.status = 400;
        throw error;
    }

    const finishedTicket = await ticketService.updateTicket(
        ticketId,
        { status: 'Afsluttet' },
        { allowStatusTransition: true }
    );
    if (!finishedTicket) {
        const error = new Error('Supportsagen kunne ikke afsluttes, da dens status er ændret');
        error.status = 409;
        throw error;
    }

    return finishedTicket;
}

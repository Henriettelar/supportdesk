import * as ticketRepository from '../repositories/ticketRepository.js';

export async function createTicket(ticket) {
    return ticketRepository.createTicket(ticket);
}

export async function updateTicket(ticketId, updates, options = {}) {
    if (!updates || typeof updates !== 'object' || Array.isArray(updates)) {
        const error = new Error('Ticket updates must be a JSON object');
        error.status = 400;
        throw error;
    }

    const editableFields = new Set(['title', 'priority', 'description', 'status']);
    const unsupportedFields = Object.keys(updates).filter((field) => !editableFields.has(field));

    if (unsupportedFields.length > 0) {
        const error = new Error(
            `These ticket fields cannot be changed through this endpoint: ${unsupportedFields.join(', ')}`
        );
        error.status = 400;
        throw error;
    }

    if (Object.hasOwn(updates, 'status')) {
        if (updates.status !== 'Afsluttet' || options.allowStatusTransition !== true) {
            const error = new Error('Status can only be changed through the finish ticket flow');
            error.status = 400;
            throw error;
        }

        return ticketRepository.updateTicket(ticketId, updates, {
            expectedStatus: 'Overtaget'
        });
    }

    return ticketRepository.updateTicket(ticketId, updates);
}

export async function assignAvailableTicket(ticketId, employeeId) {
    return ticketRepository.assignAvailableTicket(ticketId, employeeId);
}

export async function getAllTickets() {
    return ticketRepository.getAllTickets();
}

export async function getTicketById(id) {
    return ticketRepository.getTicketById(id);
}
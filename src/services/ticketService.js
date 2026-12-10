import * as ticketRepository from '../repositories/ticketRepository.js';

export async function createTicket(ticket) {
    return ticketRepository.createTicket(ticket);
}

export async function updateTicket(ticketId, ticket) {

}

export async function getAllTickets() {

}

export async function getTicketById(id) {
    return ticketRepository.getTicketById(id);
}
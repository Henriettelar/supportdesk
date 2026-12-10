import * as ticketService from '../services/ticketService.js';

export async function createTicket(req, res, next) {
    try {
        const ticket = await ticketService.createTicket(req.body);
        res.status(201).json(ticket);
    } catch (error) {
        next(error);
    }
}

export async function updateTicket(req, res, next) {
    try {
        const ticket = await ticketService.updateTicket(req.params.ticketId, req.body);
        if (!ticket) {
            const error = new Error('Supportsagen blev ikke fundet');
            error.status = 404;
            throw error;
        }
        res.status(200).json(ticket);
    } catch (error) {
        next(error);
    }
}

export async function getAllTickets(req, res, next) {
    try {
        const tickets = await ticketService.getAllTickets();
        res.status(200).json(tickets);
    } catch (error) {
        next(error);
    }
}

export async function getTicketById(req, res, next) {
    try {
        const ticket = await ticketService.getTicketById(req.params.ticketId);
        res.status(200).json(ticket);
    } catch (error) {
        next(error);
    }
}
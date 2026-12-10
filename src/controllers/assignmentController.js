import * as assignmentService from '../services/assignmentService.js';

export async function assignTicket(req, res, next) {
    try {
        const assignedTicket = await assignmentService.assignTicket(
            req.params.ticketId,
            req.body.employeeId
        );
        res.status(200).send(assignedTicket);
    } catch (error) {
        next(error);
    }
}

export async function finishTicket(req, res, next) {
    try {
        const finishedTicket = await assignmentService.finishTicket(req.params.ticketId);
        res.status(200).json(finishedTicket);
    } catch (error) {
        next(error);
    }
}

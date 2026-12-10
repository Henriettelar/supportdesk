import Ticket from '../models/ticket.js';

export async function createTicket(ticket) {
    return await Ticket.create(ticket);
}

export async function getTicketById(ticketId) {
    return Ticket.findById(ticketId).populate('employee', 'employee_name');
}

export async function assignAvailableTicket(ticketId, employeeId) {
    return Ticket.findOneAndUpdate(
        { _id: ticketId, status: 'Ledig', employee: null },
        {
            $set: {
                employee: employeeId,
                status: 'Overtaget',
                assignedAt: new Date()
            }
        },
        { new: true, runValidators: true }
    ).populate('employee', 'employee_name');
}

export async function updateTicket(ticketId, updates, conditions = {}) {
    const filter = { _id: ticketId };
    if (conditions.expectedStatus) {
        filter.status = conditions.expectedStatus;
    }
    if (conditions.employeeId) {
        filter.employee = conditions.employeeId;
    }

    return Ticket.findOneAndUpdate(filter, updates, {
        new: true,
        runValidators: true
    }).populate('employee', 'employee_name');
}

export async function getAllTickets(){
    return Ticket.find().populate('employee', 'employee_name');
}

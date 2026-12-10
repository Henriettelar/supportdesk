import { Router } from 'express';
import * as ticketController from '../controllers/ticketController.js';
import { validateId } from '../middlewares/validateId.js';
import { validateTicket } from '../middlewares/validateTicket.js';

const router = Router();

router.post('/create', validateTicket, ticketController.createTicket);
router.get('/', ticketController.getAllTickets);
router.get('/:ticketId', validateId, ticketController.getTicketById);
router.put('/:ticketId', validateId, ticketController.updateTicket);

export default router;

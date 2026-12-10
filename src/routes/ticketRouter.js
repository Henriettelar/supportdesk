import { Router } from 'express';
import * as ticketController from '../controllers/ticketController.js';
import { validateTicket } from '../middlewares/validateTicket.js';

const router = Router();

router.post('/createTicket', validateTicket, ticketController.createTicket);
router.get('/getAllTickets', ticketController.getAllTickets);
router.get('/:ticketId', ticketController.getTicketById);
router.put('/:ticketId', ticketController.updateTicket);

export default router;

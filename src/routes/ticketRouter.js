import { Router } from 'express';
const router = Router();
import * as ticketController from './controllers/ticketController';

router.post('/createTicket', ticketController.createTicket);
router.get('/getAllTickets', ticketController.getAllTickets);
router.get('/:ticketId', ticketController.findTicketById);
router.put('/:ticketId', ticketController.updateTicket);

export default router;

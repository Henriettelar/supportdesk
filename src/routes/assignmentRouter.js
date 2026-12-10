import { Router } from 'express';
const router = Router();
import * as assignmentController from '../controllers/assignmentController.js';
import {requireEmployee} from '../middlewares/requireEmployee.js';
import {validateId} from '../middlewares/validateId.js';

router.post('/assignTicket/:ticketId', validateId, requireEmployee, assignmentController.assignTicket);
router.patch('/finishTicket/:ticketId', validateId, assignmentController.finishTicket);

export default router;

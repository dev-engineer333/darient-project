import { Router } from 'express';
import { getReservations, postReservation, removeReservation } from '../controllers/reservation.controller.js';

const router = Router();

router.get('/', getReservations);
router.post('/', postReservation);
router.delete('/:id', removeReservation);

export default router;

import { Router } from 'express';
import { getSpaceById, getSpaces } from '../controllers/space.controller.js';

const router = Router();

router.get('/', getSpaces);
router.get('/:id', getSpaceById);

export default router;

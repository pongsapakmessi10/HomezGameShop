import express from 'express';
import { addKeys, getKeysByProduct } from '../controllers/keyController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/add', authMiddleware, addKeys);
router.get('/:productId', authMiddleware, getKeysByProduct);

export default router;

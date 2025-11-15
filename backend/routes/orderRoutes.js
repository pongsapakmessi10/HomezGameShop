import express from 'express';
import { buyProduct, getOrders } from '../controllers/orderController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/buy', buyProduct);
router.get('/', authMiddleware, getOrders);

export default router;

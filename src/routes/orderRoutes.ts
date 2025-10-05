import express from 'express';
import {
  fetchActiveOrderByUserId,
  fetchCompletedOrdersByUserId,
  createNewOrder,
  addProductToOrder,
} from '../Controllers/orderControllers';
import { verifyAuthToken } from '../middleware/auth';

const router = express.Router();

// Protected routes (token required)
router.get('/current/:user_id', verifyAuthToken, fetchActiveOrderByUserId);
router.get('/completed/:user_id', verifyAuthToken, fetchCompletedOrdersByUserId);
router.post('/', verifyAuthToken, createNewOrder);
router.post('/:order_id/products', verifyAuthToken, addProductToOrder);

export default router;
import express from 'express';
import {
  index,
  show,
  create,
  getByCategory,
  getTopProducts,
} from '../Controllers/productControllers';
import { verifyAuthToken } from '../middleware/auth';

const router = express.Router();

// Public routes
router.get('/', index);
router.get('/:id', show);
router.get('/category/:category', getByCategory);
router.get('/top/popular', getTopProducts);


router.post('/', verifyAuthToken, create);

export default router;
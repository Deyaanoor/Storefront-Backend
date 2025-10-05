import express from 'express';
import {
  index,
  show,
  create,
  authenticate,
} from '../Controllers/userControllers';
import { verifyAuthToken } from '../middleware/auth';

const router = express.Router();

router.post('/', create); // Create user 
router.post('/authenticate', authenticate); // Login
router.get('/', verifyAuthToken, index);
router.get('/:id', verifyAuthToken, show);

export default router;
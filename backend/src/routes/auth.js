import { Router } from 'express';
import * as authController from '../controllers/auth.js';

export const router = Router();

router.post('/login', authController.login);

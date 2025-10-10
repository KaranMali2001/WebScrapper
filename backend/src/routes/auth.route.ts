import { authController } from '@/controllers/auth.controller';
import { validateRequest } from '@/middleware/zod.middleware';
import { loginSchema, registerSchema } from '@/validators/auth.validator';
import express from 'express';

const router = express.Router();

router.post('/register', validateRequest(registerSchema), authController.register);
router.post('/login', validateRequest(loginSchema), authController.login);
export default router;

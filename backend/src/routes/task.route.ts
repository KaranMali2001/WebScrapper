import { taskController } from '@/controllers/task.controller';
import { authenticate } from '@/middleware/auth';
import { validateRequest } from '@/middleware/zod.middleware';
import { createTaskSchema } from '@/validators/task.validator';
import express from 'express';

const router = express.Router();

router.post('/', authenticate, validateRequest(createTaskSchema), taskController.createTask);
router.get('/', authenticate, taskController.listTask);
router.get('/:id', authenticate, taskController.getTask);
export default router;

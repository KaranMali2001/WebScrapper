import { z } from 'zod';

export const createTaskSchema = z.object({
  url: z
    .string()
    .url('Invalid URL')
    .max(2048, 'URL must be less than 2048 characters'),
  questions: z
    .array(
      z.string().min(1, 'Question cannot be empty').max(1000, 'Question must be less than 1000 characters'),
    )
    .min(1, 'At least one question is required')
    .max(10, 'Maximum 10 questions allowed per task'),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;

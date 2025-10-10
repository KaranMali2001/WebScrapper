import { taskService } from '@/services/task.service';
import { CreateTaskInput } from '@/validators/task.validator';
import { Request, Response } from 'express';
export const taskController = {
  createTask: async (req: Request, res: Response) => {
    try {
      const { url, questions } = req.body as CreateTaskInput;

      const result = await taskService.createTask(req.user.userId, { url, questions });

      res.status(201).json({
        message: 'Task created successfully',
        ...result,
      });
    } catch (error) {
      console.error(' Create task error:', error);
      res.status(500).json({ error: 'Failed to create task' });
    }
  },
  getTask: async (req: Request, res: Response) => {
    try {
      const taskId = req.params.id;

      const result = await taskService.getTask(taskId, req.user.userId);

      res.status(200).json(result);
    } catch (error) {
      console.error('Get task error:', error);
      res.status(500).json({ error: 'Failed to get task' });
    }
  },
  listTask: async (req: Request, res: Response) => {
    try {
      const tasks = await taskService.getTasksList(req.user.userId);

      res.status(200).json({ tasks });
    } catch (error) {
      console.error(' List tasks error:', error);
      res.status(500).json({ error: 'Failed to list tasks' });
    }
  },
  deleteTask: async (req: Request, res: Response) => {
    try {
      const taskId = req.params.id;

      const result = await taskService.deleteTask(taskId, req.user.userId);

      if (!result) {
        res.status(404).json({ error: 'Task not found' });
        return;
      }

      res.status(200).json({ message: 'Task deleted successfully' });
    } catch (error) {
      console.error('Delete task error:', error);
      res.status(500).json({ error: 'Failed to delete task' });
    }
  },
};

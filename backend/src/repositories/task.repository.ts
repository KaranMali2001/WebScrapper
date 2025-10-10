import { db } from '@/config/database';
import { tasksTable } from '@/models/task.model';
import { and, eq } from 'drizzle-orm';

export const taskRepository = {
  createTask: async (url: string, userId: string) => {
    return await db
      .insert(tasksTable)
      .values({
        url,
        userId,
      })
      .returning();
  },
  getTask: async (taskId: string, userId: string) => {
    return await db
      .select()
      .from(tasksTable)
      .where(and(eq(tasksTable.id, taskId), eq(tasksTable.userId, userId)));
  },
  getListOfTasks: async (userId: string) => {
    return await db.select().from(tasksTable).where(eq(tasksTable.userId, userId));
  },
  updateStatus: async (taskId: string, status: string) => {
    return await db.update(tasksTable).set({ status }).where(eq(tasksTable.id, taskId)).returning();
  },
  deleteTask: async (taskId: string, userId: string) => {
    return await db
      .delete(tasksTable)
      .where(and(eq(tasksTable.id, taskId), eq(tasksTable.userId, userId)))
      .returning();
  },
};

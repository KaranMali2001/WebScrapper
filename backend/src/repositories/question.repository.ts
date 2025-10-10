import { db } from '@/config/database';
import { Question, questionsTable } from '@/models/question.model';
import { Task, tasksTable } from '@/models/task.model';
import { usersTable } from '@/models/user.model';
import { and, eq } from 'drizzle-orm';

export const questionRepository = {
  getTaskWithQuestionsByTaskId: async (taskId: string, userId: string) => {
    const rows = await db
      .select({
        question: questionsTable,
        task: tasksTable,
      })
      .from(questionsTable)
      .innerJoin(tasksTable, eq(questionsTable.taskId, tasksTable.id))
      .innerJoin(usersTable, eq(usersTable.id, tasksTable.userId))
      .where(and(eq(questionsTable.taskId, taskId), eq(usersTable.id, userId)));

    if (rows.length === 0) return null;

    const { task } = rows[0];
    const questions = rows.map((r) => r.question);

    return { task, questions };
  },
  getTasksWithQuestions: async (userId: string): Promise<{ task: Task; questions: Question[] }[]> => {
    const rows = await db
      .select({
        question: questionsTable,
        task: tasksTable,
      })
      .from(questionsTable)
      .innerJoin(tasksTable, eq(questionsTable.taskId, tasksTable.id))
      .innerJoin(usersTable, eq(usersTable.id, tasksTable.userId))
      .where(eq(tasksTable.userId, userId));

    // Group all questions by task
    const taskMap = new Map<string, { task: Task; questions: Question[] }>();

    for (const row of rows) {
      const taskId = row.task.id;
      if (!taskMap.has(taskId)) {
        taskMap.set(taskId, { task: row.task, questions: [] });
      }
      taskMap.get(taskId)!.questions.push(row.question);
    }

    return Array.from(taskMap.values());
  },
  createQuestion: async (question: string, taskId: string) => {
    return db.insert(questionsTable).values({ question, taskId }).returning();
  },
};

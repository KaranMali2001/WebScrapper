import { questionRepository } from '@/repositories/question.repository';
import { taskRepository } from '@/repositories/task.repository';
import { scrapingQueue } from '@/server';
import { CreateTaskInput } from '@/validators/task.validator';

export const taskService = {
  createTask: async (userId: string, data: CreateTaskInput) => {
    // Create task
    const [task] = await taskRepository.createTask(data.url, userId);

    const [questions] = await Promise.all(
      data.questions.map(async (question) => {
        return await questionRepository.createQuestion(question, task.id);
      }),
    );

    // Add job to queue
    const job = await scrapingQueue.add('scrape-and-answer', {
      taskId: task.id,
      url: data.url,
      questionIds: questions.map((q) => q.id),
    });

    return {
      task: {
        id: task.id,
        url: task.url,
        status: task.status,
        createdAt: task.createdAt,
      },
      questions: questions.map((q) => ({
        id: q.id,
        question: q.question,
        status: q.status,
      })),
    };
  },
  getTask: async (taskId: string, userId: string) => {
    // Get questions
    const data = await questionRepository.getTaskWithQuestionsByTaskId(taskId, userId);
    if (!data) {
      return null;
    }
    const { task, questions } = data;
    return {
      task: {
        id: task.id,
        url: task.url,
        status: task.status,
        scrapedContent: task.scrapedContent,
        errorMessage: task.errorMessage,
        createdAt: task.createdAt,
        updatedAt: task.updatedAt,
      },
      questions: questions.map((q) => ({
        id: q.id,
        question: q.question,
        answer: q.answer,
        status: q.status,
        errorMessage: q.errorMessage,
        createdAt: q.createdAt,
        updatedAt: q.updatedAt,
      })),
    };
  },
  getTasksList: async (userId: string) => {
    return await questionRepository.getTasksWithQuestions(userId);
  },
  deleteTask: async (taskId: string, userId: string) => {
    const result = await taskRepository.deleteTask(taskId, userId);
    if (result.length === 0) {
      return null;
    }
    return result[0];
  },
};

import { getServerAxiosInstance } from "@/lib/axios-server";
import { TaskListItem, TaskWithQuestions } from "@/types/task";

/**
 * Server-side tasks API functions
 * These should only be used in Server Components, Server Actions, or Route Handlers
 */
export const tasksServerApi = {
  getTasks: async (): Promise<{ tasks: TaskListItem[] }> => {
    const axiosInstance = await getServerAxiosInstance();
    const response = await axiosInstance.get<{ tasks: TaskListItem[] }>("/tasks");
    return response.data;
  },

  getTask: async (id: string): Promise<TaskWithQuestions> => {
    const axiosInstance = await getServerAxiosInstance();
    const response = await axiosInstance.get<TaskWithQuestions>(`/tasks/${id}`);
    return response.data;
  },
};

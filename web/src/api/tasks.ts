import { axiosInstance } from "@/lib/axios";
import { CreateTaskRequest, CreateTaskResponse, TaskListItem, TaskWithQuestions } from "@/types/task";

export const tasksApi = {
  createTask: async (data: CreateTaskRequest): Promise<CreateTaskResponse> => {
    const response = await axiosInstance.post<CreateTaskResponse>("/tasks", data);
    return response.data;
  },

  getTasks: async (): Promise<{ tasks: TaskListItem[] }> => {
    const response = await axiosInstance.get<{ tasks: TaskListItem[] }>("/tasks");
    return response.data;
  },

  getTask: async (id: string): Promise<TaskWithQuestions> => {
    const response = await axiosInstance.get<TaskWithQuestions>(`/tasks/${id}`);
    return response.data;
  },

  deleteTask: async (id: string): Promise<{ message: string }> => {
    const response = await axiosInstance.delete<{ message: string }>(`/tasks/${id}`);
    return response.data;
  },
};

import { tasksApi } from "@/api/tasks";
import { CreateTaskRequest } from "@/types/task";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useTasksList() {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: () => tasksApi.getTasks(),
  });
}

export function useTask(id: string) {
  return useQuery({
    queryKey: ["task", id],
    queryFn: () => tasksApi.getTask(id),
    enabled: !!id,
    refetchInterval: (query) => {
      const data = query.state.data;
      // Refetch every 3 seconds if task is pending or processing
      if (data?.task.status === "pending" || data?.task.status === "processing") {
        return 3000;
      }
      return false;
    },
  });
}

export function useCreateTask() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTaskRequest) => tasksApi.createTask(data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      toast.success("Task created successfully!");
      router.push(`/dashboard/tasks/${data.task.id}`);
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Failed to create task");
    },
  });
}

export function useDeleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (taskId: string) => tasksApi.deleteTask(taskId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      toast.success("Task deleted successfully!");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Failed to delete task");
    },
  });
}

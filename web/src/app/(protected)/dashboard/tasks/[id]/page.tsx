import { tasksServerApi } from "@/api/tasks.server";
import { HydrationBoundary, QueryClient, dehydrate } from "@tanstack/react-query";
import { TaskDetailClient } from "./TaskDetailClient";

interface TaskDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function TaskDetailPage({ params }: TaskDetailPageProps) {
  const { id } = await params;
  const queryClient = new QueryClient();

  try {
    await queryClient.prefetchQuery({
      queryKey: ["task", id],
      queryFn: () => tasksServerApi.getTask(id),
    });
  } catch (error) {
    console.error("Failed to prefetch task:", error);
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <TaskDetailClient id={id} />
    </HydrationBoundary>
  );
}

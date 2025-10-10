import { tasksServerApi } from "@/api/tasks.server";
import { HydrationBoundary, QueryClient, dehydrate } from "@tanstack/react-query";
import { DashboardClient } from "./DashboardClient";

export default async function DashboardPage() {
  const queryClient = new QueryClient();

  try {
    await queryClient.prefetchQuery({
      queryKey: ["tasks"],
      queryFn: () => tasksServerApi.getTasks(),
    });
  } catch (error) {
    // Error will be handled on client side
    console.error("Failed to prefetch tasks:", error);
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <DashboardClient />
    </HydrationBoundary>
  );
}

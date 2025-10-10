"use client";

import { TaskCard } from "@/components/tasks/TaskCard";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";
import { useTasksList } from "@/hooks/useTasks";
import { AlertCircle, FolderOpen } from "lucide-react";

export function DashboardClient() {
  const { data, isLoading, error } = useTasksList();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner className="h-8 w-8" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>Failed to load tasks. Please try again later.</AlertDescription>
      </Alert>
    );
  }

  const tasks = data?.tasks || [];

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] sm:min-h-[400px] text-center px-4">
        <FolderOpen className="h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground mb-4" />
        <h2 className="text-xl sm:text-2xl font-semibold mb-2">No tasks yet</h2>
        <p className="text-sm sm:text-base text-muted-foreground mb-4 max-w-md">Create your first web scraping task to get started</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold">Your Tasks</h2>
        <p className="text-sm sm:text-base text-muted-foreground">Manage and view all your scraping tasks</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {tasks.map((task) => (
          <TaskCard key={task.task.id} task={task} />
        ))}
      </div>
    </div>
  );
}

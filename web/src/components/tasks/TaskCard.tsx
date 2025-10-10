import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useDeleteTask } from "@/hooks/useTasks";
import Link from "next/link";

import { TaskListItem } from "@/types/task";
import { AlertDialogCancel, AlertDialogTrigger } from "@radix-ui/react-alert-dialog";
import { CheckCircle, Clock, Loader2, Trash2, XCircle } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "../ui/alert-dialog";

const statusConfig = {
  pending: {
    icon: Clock,
    variant: "secondary" as const,
    label: "Pending",
  },
  processing: {
    icon: Loader2,
    variant: "default" as const,
    label: "Processing",
  },
  completed: {
    icon: CheckCircle,
    variant: "default" as const,
    label: "Completed",
  },
  failed: {
    icon: XCircle,
    variant: "destructive" as const,
    label: "Failed",
  },
};

interface TaskCardProps {
  task: TaskListItem;
}

export function TaskCard({ task }: TaskCardProps) {
  const config = statusConfig[task.task.status];
  const StatusIcon = config.icon;
  const completedQuestions = task.questions.filter((q) => q.status === "completed").length;
  const questionCount = task.questions.length;
  const progress = questionCount > 0 ? (completedQuestions / questionCount) * 100 : 0;

  const deleteTask = useDeleteTask();

  const handleDelete = () => {
    deleteTask.mutate(task.task.id);
  };

  return (
    <Link href={`/dashboard/tasks/${task.task.id}`}>
      <Card className="hover:border-primary transition-colors cursor-pointer h-full">
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex-1 min-w-0">
              <CardTitle className="text-base sm:text-lg truncate" title={task.task.url}>
                {task.task.url}
              </CardTitle>
              <CardDescription className="mt-1 text-xs sm:text-sm">{new Date(task.task.createdAt).toLocaleString()}</CardDescription>
            </div>
            <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2">
              <Badge variant={config.variant} className="text-xs">
                <StatusIcon className="mr-1 h-3 w-3" />
                <span className="hidden xs:inline">{config.label}</span>
              </Badge>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    disabled={deleteTask.isPending}
                    className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive flex-shrink-0"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="mx-4 max-w-md">
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete Task</AlertDialogTitle>
                    <AlertDialogDescription className="text-sm">
                      Are you sure you want to delete this task? This action cannot be undone and will permanently remove the task and all its associated questions.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter className="flex-col sm:flex-row gap-2">
                    <AlertDialogCancel className="w-full sm:w-auto">Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete} className="w-full sm:w-auto bg-destructive text-destructive-foreground hover:bg-destructive/90">
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-2">
            <div className="flex justify-between text-xs sm:text-sm">
              <span className="text-muted-foreground">
                Questions: {completedQuestions}/{questionCount}
              </span>
              <span className="font-medium">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";

import { TaskListItem } from "@/types/task";
import { CheckCircle, Clock, Loader2, XCircle } from "lucide-react";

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
  const completedQuestions = task.questions.filter(q => q.status === 'completed').length;
  const questionCount = task.questions.length;
  const progress = questionCount > 0 ? (completedQuestions / questionCount) * 100 : 0;

  return (
    <Link href={`/dashboard/tasks/${task.task.id}`}>
      <Card className="hover:border-primary transition-colors cursor-pointer">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-lg truncate">{task.task.url}</CardTitle>
              <CardDescription className="mt-1">{new Date(task.task.createdAt).toLocaleString()}</CardDescription>
            </div>
            <Badge variant={config.variant} className="ml-2">
              <StatusIcon className="mr-1 h-3 w-3" />
              {config.label}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                Questions: {completedQuestions}/{questionCount}
              </span>
              <span className="font-medium">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

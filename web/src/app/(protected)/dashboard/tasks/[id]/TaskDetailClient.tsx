"use client";

import Link from "next/link";
import { useTask } from "@/hooks/useTasks";
import { QuestionCard } from "@/components/tasks/QuestionCard";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AlertCircle, Clock, CheckCircle, XCircle, Loader2, ExternalLink } from "lucide-react";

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

interface TaskDetailClientProps {
  id: string;
}

export function TaskDetailClient({ id }: TaskDetailClientProps) {
  const { data, isLoading, error } = useTask(id);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner className="h-8 w-8" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Failed to load task details. Please try again later.
        </AlertDescription>
      </Alert>
    );
  }

  const { task, questions } = data;
  const config = statusConfig[task.status];
  const StatusIcon = config.icon;
  const completedQuestions = questions.filter(
    (q) => q.status === "completed"
  ).length;
  const progress = (completedQuestions / questions.length) * 100;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <Link
          href="/dashboard"
          className="text-sm text-muted-foreground hover:text-primary"
        >
          ← Back to Dashboard
        </Link>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-2xl flex items-center gap-2">
                Task Details
                <Badge variant={config.variant}>
                  <StatusIcon
                    className={`mr-1 h-3 w-3 ${task.status === "processing" ? "animate-spin" : ""}`}
                  />
                  {config.label}
                </Badge>
              </CardTitle>
              <CardDescription className="mt-2">
                Created {new Date(task.createdAt).toLocaleString()}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              URL:
            </p>
            <a
              href={task.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline flex items-center gap-1"
            >
              {task.url}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">
                Progress: {completedQuestions}/{questions.length} questions
                answered
              </span>
              <span className="font-medium">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} />
          </div>

          {task.errorMessage && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{task.errorMessage}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Questions & Answers</h3>
        {questions.map((question, index) => (
          <QuestionCard key={question.id} question={question} index={index} />
        ))}
      </div>
    </div>
  );
}

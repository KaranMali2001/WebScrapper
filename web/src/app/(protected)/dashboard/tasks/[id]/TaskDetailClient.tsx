"use client";

import { QuestionCard } from "@/components/tasks/QuestionCard";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Spinner } from "@/components/ui/spinner";
import { useTask } from "@/hooks/useTasks";
import { AlertCircle, CheckCircle, Clock, ExternalLink, Loader2, XCircle } from "lucide-react";
import Link from "next/link";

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
        <AlertDescription>Failed to load task details. Please try again later.</AlertDescription>
      </Alert>
    );
  }

  const { task, questions } = data;
  const config = statusConfig[task.status];
  const StatusIcon = config.icon;
  const completedQuestions = questions.filter((q) => q.status === "completed").length;
  const progress = (completedQuestions / questions.length) * 100;

  return (
    <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
      <div>
        <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary">
          ← Back to Dashboard
        </Link>
      </div>

      <Card>
        <CardHeader className="px-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex-1 min-w-0">
              <CardTitle className="text-lg sm:text-2xl flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-2">
                <span>Task Details</span>
                <Badge variant={config.variant} className="text-xs self-start">
                  <StatusIcon className={`mr-1 h-3 w-3 ${task.status === "processing" ? "animate-spin" : ""}`} />
                  {config.label}
                </Badge>
              </CardTitle>
              <CardDescription className="mt-2 text-xs sm:text-sm">Created {new Date(task.createdAt).toLocaleString()}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 px-4 sm:px-6">
          <div>
            <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">URL:</p>
            <a href={task.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-start gap-1 break-all text-sm sm:text-base">
              <span className="break-all">{task.url}</span>
              <ExternalLink className="h-3 w-3 mt-0.5 flex-shrink-0" />
            </a>
          </div>

          <div>
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between text-xs sm:text-sm mb-2">
              <span className="text-muted-foreground">
                Progress: {completedQuestions}/{questions.length} questions answered
              </span>
              <span className="font-medium">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {task.errorMessage && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-sm break-words">{task.errorMessage}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h3 className="text-lg sm:text-xl font-semibold px-1">Questions & Answers</h3>
        <div className="space-y-4">
          {questions.map((question, index) => (
            <QuestionCard key={question.id} question={question} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

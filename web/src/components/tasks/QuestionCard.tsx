import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Question } from "@/types/question";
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

interface QuestionCardProps {
  question: Question;
  index: number;
}

export function QuestionCard({ question, index }: QuestionCardProps) {
  const config = statusConfig[question.status];
  const StatusIcon = config.icon;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-base font-medium">Question {index + 1}</CardTitle>
          <Badge variant={config.variant}>
            <StatusIcon className={`mr-1 h-3 w-3 ${question.status === "processing" ? "animate-spin" : ""}`} />
            {config.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-2">Question:</p>
          <p className="text-sm">{question.question}</p>
        </div>

        {question.answer && (
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-2">Answer:</p>
            <div className="text-sm bg-muted p-3 rounded-md whitespace-pre-wrap">{question.answer}</div>
          </div>
        )}

        {question.errorMessage && (
          <div>
            <p className="text-sm font-medium text-destructive mb-2">Error:</p>
            <p className="text-sm text-destructive">{question.errorMessage}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

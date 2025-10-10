import { Question, QuestionStatus } from "./question";

export type TaskStatus = "pending" | "processing" | "completed" | "failed";

export interface Task {
  id: string;
  url: string;
  status: TaskStatus;
  scrapedContent?: string | null;
  errorMessage?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TaskWithQuestions {
  task: Task;
  questions: Question[];
}

export interface TaskListItem {
  task: {
    id: string;
    userId: string;
    url: string;
    status: TaskStatus;
    scrapedContent?: string | null;
    errorMessage?: string | null;
    createdAt: string;
    updatedAt: string;
  };
  questions: Question[];
}

export interface CreateTaskRequest {
  url: string;
  questions: string[];
}

export interface CreateTaskResponse {
  message: string;
  task: {
    id: string;
    url: string;
    status: TaskStatus;
    createdAt: string;
  };
  questions: {
    id: string;
    question: string;
    status: QuestionStatus;
  }[];
}

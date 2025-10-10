export type QuestionStatus = "pending" | "processing" | "completed" | "failed";

export interface Question {
  id: string;
  question: string;
  answer?: string | null;
  status: QuestionStatus;
  errorMessage?: string | null;
  createdAt: string;
  updatedAt: string;
}

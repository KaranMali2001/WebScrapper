"use client";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCreateTask } from "@/hooks/useTasks";
import { Loader2, Plus, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function NewTaskPage() {
  const [url, setUrl] = useState("");
  const [questions, setQuestions] = useState<string[]>([""]);
  const createTaskMutation = useCreateTask();

  const addQuestion = () => {
    setQuestions([...questions, ""]);
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const updateQuestion = (index: number, value: string) => {
    const newQuestions = [...questions];
    newQuestions[index] = value;
    setQuestions(newQuestions);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validQuestions = questions.filter((q) => q.trim());
    if (validQuestions.length === 0) {
      return;
    }
    createTaskMutation.mutate({ url, questions: validQuestions });
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-4 sm:mb-6">
        <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary">
          ← Back to Dashboard
        </Link>
      </div>

      <Card>
        <CardHeader className="px-4 sm:px-6">
          <CardTitle className="text-xl sm:text-2xl">Create New Scraping Task</CardTitle>
          <CardDescription className="text-sm sm:text-base">Enter a website URL and questions you want answered about the content</CardDescription>
        </CardHeader>
        <CardContent className="px-4 sm:px-6">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            <div className="space-y-2">
              <Label htmlFor="url" className="text-sm sm:text-base">
                Website URL
              </Label>
              <Input
                id="url"
                type="url"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
                disabled={createTaskMutation.isPending}
                className="text-sm sm:text-base"
              />
            </div>

            <div className="space-y-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <Label className="text-sm sm:text-base">Questions</Label>
                <Button type="button" variant="outline" size="sm" onClick={addQuestion} disabled={createTaskMutation.isPending || questions.length >= 10} className="self-start sm:self-auto">
                  <Plus className="h-4 w-4 mr-1" />
                  <span className="text-sm">Add Question</span>
                </Button>
              </div>

              {questions.map((question, index) => (
                <div key={index} className="flex flex-col gap-2 sm:flex-row">
                  <Input
                    placeholder={`Question ${index + 1}`}
                    value={question}
                    onChange={(e) => updateQuestion(index, e.target.value)}
                    required
                    disabled={createTaskMutation.isPending}
                    className="flex-1 text-sm sm:text-base"
                  />
                  {questions.length > 1 && (
                    <Button type="button" variant="outline" size="icon" onClick={() => removeQuestion(index)} disabled={createTaskMutation.isPending} className="self-end sm:self-auto flex-shrink-0">
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}

              {questions.length >= 10 && (
                <Alert>
                  <AlertDescription className="text-sm">Maximum 10 questions per task</AlertDescription>
                </Alert>
              )}
            </div>

            <Button type="submit" className="w-full text-sm sm:text-base" disabled={createTaskMutation.isPending}>
              {createTaskMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating Task...
                </>
              ) : (
                "Create Task"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

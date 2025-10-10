import { redisConnection } from '@/config/queue';
import { questionRepository } from '@/repositories/question.repository';
import { taskRepository } from '@/repositories/task.repository';

import { aiService } from '@/services/ai.service';
import { scrapperService } from '@/services/scraper.service';

import { Job, Worker } from 'bullmq';

interface ScrapingJobData {
  taskId: string;
  url: string;
  questionIds: string[];
}

const processScrapingJob = async (job: Job<ScrapingJobData>) => {
  const { taskId, url, questionIds } = job.data;

  try {
    // Update task status to processing
    await taskRepository.updateStatus(taskId, 'processing');

    // Scrape the website
    const scrapedContent = await scrapperService.scrapeWebsite(url);

    // Get all questions for this task
    const allQuestions = await questionRepository.getQuestionsByTaskId(taskId);

    // Ask AI to answer all questions
    const answers = await aiService.askQuestion(
      scrapedContent,
      allQuestions.map((q) => q.question),
    );

    // Update each question with its answer
    await Promise.all(answers.map((answer, index) => questionRepository.updateAns(allQuestions[index].id, answer.ans, 'completed')));

    // Update task status to completed
    await taskRepository.updateStatus(taskId, 'completed');
  } catch (error) {
    // Update task status to failed
    await taskRepository.updateStatus(taskId, 'failed');

    // Mark all questions as failed
    const allQuestions = await questionRepository.getQuestionsByTaskId(taskId);
    await Promise.all(allQuestions.map((question) => questionRepository.updateQuestion(question.id, 'failed')));

    throw error;
  }
};
let scrapingWorker: Worker<ScrapingJobData> | null = null;

export async function initWorker() {
  scrapingWorker = new Worker<ScrapingJobData>('scraping', processScrapingJob, {
    connection: redisConnection,
    concurrency: 5,
  });

  scrapingWorker.on('completed', (job) => {
    console.log('job completed', job.id);
  });

  scrapingWorker.on('failed', (job, err) => {
    console.error(` Job ${job?.id} failed:`, err);
  });

  scrapingWorker.on('error', (err) => {
    console.error(' Worker error:', err.message);
  });

  return scrapingWorker;
}

export { scrapingWorker };

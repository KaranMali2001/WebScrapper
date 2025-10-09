import { Queue } from 'bullmq';
import Redis from 'ioredis';
export let redisConnection: Redis;
export async function initRedis(): Promise<void> {
  const redisUrl = process.env.REDIS_URL;
  if (!redisUrl) {
    throw new Error('REDIS_URL is not defined');
  }
  redisConnection = new Redis(redisUrl, {
    maxRetriesPerRequest: null,
    enableReadyCheck: false,
    tls: {
      rejectUnauthorized: false,
    },
  });
  redisConnection.on('connect', () => {
    console.log('Redis Connected successfully');
  });

  redisConnection.on('error', (error) => {
    console.error(' Redis Connection error:', error.message);
  });
  redisConnection.on('end', () => {
    console.log('Redis Connection ended');
  });
}
export async function initQueue(): Promise<Queue<any, any, string, any, any, string>> {
  return new Queue('scraping', {
    connection: redisConnection,
    defaultJobOptions: {
      attempts: 2,
      backoff: {
        type: 'exponential',
        delay: 2000,
      },
      removeOnComplete: {
        count: 100,
        age: 24 * 3600,
      },
      removeOnFail: {
        count: 1000,
        age: 7 * 24 * 3600,
      },
    },
  });
}

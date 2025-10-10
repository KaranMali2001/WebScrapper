import { app } from '@/app';
import { db } from '@/config/database';

import { Queue } from 'bullmq';
import { initQueue, initRedis } from './config/queue';
import { initWorker } from './config/worker';
const PORT = process.env.PORT || 8000;
export let scrapingQueue: Queue<any, any, string, any, any, string>;

(async () => {
  try {
    await db.execute('select 1');
    console.log('DB Connected to the database');
    await initRedis();
    console.log('Redis Connected to the redis');
    scrapingQueue = await initQueue();
    console.log('Queue Connected to the queue');
    await initWorker();
    console.log('Worker]Connected to the worker');
  } catch (error) {
    console.error(' Error While Starting Server', error);
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(` Server running on http://localhost:${PORT}`);
  });
})();

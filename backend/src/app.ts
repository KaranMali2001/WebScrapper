import cors from 'cors';
import 'dotenv/config';
import express, { Errback, Request, Response } from 'express';
import morgan from 'morgan';

import authRoutes from '@/routes/auth.route';
import taskRoutes from '@/routes/task.route';

export const app = express();

app.use(express.json());

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:8000',
    credentials: true,
  }),
);

app.use(morgan('dev'));

app.get('/', (req: Request, res: Response) => {
  res.send('Server is up and running');
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/tasks', taskRoutes);

app.use((err: Errback, req: Request, res: Response, _next: Function) => {
  console.error(err);
  res.status(500).send('Something went wrong');
});

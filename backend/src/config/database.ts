import { questionsRelations, questionsTable } from '@/models/question.model';
import { tasksRelations, tasksTable } from '@/models/task.model';
import { usersTable } from '@/models/user.model';
import { Pool } from '@neondatabase/serverless';
import 'dotenv/config';
import { drizzle } from 'drizzle-orm/neon-serverless';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export const db = drizzle(pool, {
  schema: {
    usersTable,
    tasksTable,
    tasksRelations,
    questionsTable,
    questionsRelations,
  },
});

import { relations } from 'drizzle-orm';
import { pgTable, text, timestamp, uuid, varchar } from 'drizzle-orm/pg-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { questionsTable } from './question.model';
import { usersTable } from './user.model';

export const tasksTable = pgTable('tasks', {
  id: uuid().primaryKey().defaultRandom(),
  userId: uuid()
    .notNull()
    .references(() => usersTable.id, { onDelete: 'cascade' }),
  url: varchar({ length: 2048 }).notNull(),
  status: varchar({ length: 50 }).notNull().default('pending'), // pending, processing, completed, failed
  scrapedContent: text(),
  errorMessage: text(),
  createdAt: timestamp().defaultNow().notNull(),
  updatedAt: timestamp()
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});

export const tasksRelations = relations(tasksTable, ({ one, many }) => ({
  user: one(usersTable, {
    fields: [tasksTable.userId],
    references: [usersTable.id],
  }),
  questions: many(questionsTable),
}));

export const taskInsertSchema = createInsertSchema(tasksTable);
export const taskSelectSchema = createSelectSchema(tasksTable);

export type Task = typeof tasksTable.$inferSelect;
export type NewTask = typeof tasksTable.$inferInsert;

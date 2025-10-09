import { relations } from 'drizzle-orm';
import { pgTable, text, timestamp, uuid, varchar } from 'drizzle-orm/pg-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { tasksTable } from './task.model';

export const questionsTable = pgTable('questions', {
  id: uuid().primaryKey().defaultRandom(),
  taskId: uuid()
    .notNull()
    .references(() => tasksTable.id, { onDelete: 'cascade' }),
  question: text().notNull(),
  answer: text(),
  status: varchar({ length: 50 }).notNull().default('pending'), // pending, processing, completed, failed
  errorMessage: text(),
  createdAt: timestamp().defaultNow().notNull(),
  updatedAt: timestamp()
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});

export const questionsRelations = relations(questionsTable, ({ one }) => ({
  task: one(tasksTable, {
    fields: [questionsTable.taskId],
    references: [tasksTable.id],
  }),
}));

export const questionInsertSchema = createInsertSchema(questionsTable);
export const questionSelectSchema = createSelectSchema(questionsTable);

export type Question = typeof questionsTable.$inferSelect;
export type NewQuestion = typeof questionsTable.$inferInsert;

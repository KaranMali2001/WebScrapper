import { db } from '@/config/database';
import { NewUser, usersTable } from '@/models/user.model';
import { eq } from 'drizzle-orm';

export const userRepository = {
  findUserByEmail: async (email: string) => {
    const [user] = await db.select().from(usersTable).where(eq(usersTable.email, email)).limit(1);

    return user;
  },
  createUser: async (userData: Omit<NewUser, 'id' | 'createdAt' | 'updatedAt'>) => {
    const [user] = await db.insert(usersTable).values(userData).returning();

    return user;
  },
};

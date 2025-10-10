import { userRepository } from '@/repositories/user.repository';
import { signToken } from '@/utils/jwt';
import { comparePassword, hashPassword } from '@/utils/password';
import { RegisterInput } from '@/validators/auth.validator';

export const authService = {
  login: async (email: string, password: string) => {
    const user = await userRepository.findUserByEmail(email);
    if (!user) {
      throw new Error('User not found');
    }
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new Error('Invalid password');
    }
    const token = signToken({
      userId: user.id,
      email: user.email,
      username: user.username,
    });
    return {
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    };
  },
  register: async (data: RegisterInput) => {
    const existingUser = await userRepository.findUserByEmail(data.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Hash password
    const hashedPassword = await hashPassword(data.password);

    // Create user
    const user = await userRepository.createUser({
      username: data.username,
      email: data.email,
      password: hashedPassword,
    });

    // Generate token
    const token = signToken({
      userId: user.id,
      email: user.email,
      username: user.username,
    });

    return {
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    };
  },
};

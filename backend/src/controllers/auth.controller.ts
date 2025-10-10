import { authService } from '@/services/auth.service';
import { LoginInput, RegisterInput } from '@/validators/auth.validator';
import { Request, Response } from 'express';
export const authController = {
  login: async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body as LoginInput;
      const result = await authService.login(email, password);

      res.status(200).json({
        message: 'Login successful',
        ...result,
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ error: 'Failed to login' });
    }
  },
  register: async (req: Request, res: Response) => {
    try {
      const { email, password, username } = req.body as RegisterInput;
      const result = await authService.register({ email, password, username });

      res.status(201).json({
        message: 'User registered successfully',
        ...result,
      });
    } catch (error) {
      console.error(' Register error:', error);
      res.status(500).json({ error: 'Failed to register user' });
    }
  },
};

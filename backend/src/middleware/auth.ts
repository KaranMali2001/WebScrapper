import { JwtPayload, verifyToken } from '@/utils/jwt';
import { NextFunction, Request, Response } from 'express';

declare global {
  namespace Express {
    interface Request {
      user: JwtPayload;
    }
  }
}

export const authenticate = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'No token provided' });
      return;
    }

    const token = authHeader.substring(7);
    const decoded = verifyToken(token);

    req.user = decoded;
    next();
  } catch (error) {
    console.error('error while authenticating', error);
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};

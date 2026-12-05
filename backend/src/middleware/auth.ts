import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

import { User, type UserDocument } from '../models/User.js';
import { verifyAuthToken } from '../services/jwt.js';
import type { AuthTokenPayload } from '../types.js';

export type AuthenticatedRequest = Request & {
  userId: string;
  user: UserDocument;
};

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  const header = req.headers.authorization;
  const token = header?.startsWith('Bearer ') ? header.slice('Bearer '.length).trim() : '';
  if (!token) {
    res.status(401).json({ error: 'Missing authorization token' });
    return;
  }

  let payload: AuthTokenPayload;
  try {
    payload = verifyAuthToken(token);
  } catch (error) {
    const message =
      error instanceof jwt.TokenExpiredError
        ? 'Session expired. Please sign in again.'
        : 'Invalid or expired token. Please sign in again.';
    res.status(401).json({ error: message });
    return;
  }

  try {
    const user = await User.findById(payload.userId);
    if (!user) {
      res.status(401).json({ error: 'User not found' });
      return;
    }

    const authReq = req as AuthenticatedRequest;
    authReq.userId = user._id.toString();
    authReq.user = user;
    next();
  } catch (error) {
    next(error);
  }
}

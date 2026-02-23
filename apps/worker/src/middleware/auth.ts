import { createMiddleware } from 'hono/factory';
import { verifyToken } from '@clerk/backend';
import type { AppEnv } from '../types';

/**
 * Clerk JWT authentication middleware.
 * Extracts the bearer token and verifies it using Clerk's backend SDK.
 * Attaches the resolved clerkUserId to the Hono context.
 */
export const authMiddleware = createMiddleware<AppEnv>(async (c, next) => {
  const authHeader = c.req.header('Authorization');
  const token = authHeader?.replace('Bearer ', '') ?? c.req.header('__session');

  if (!token) {
    return c.json({ success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }, 401);
  }

  try {
    const payload = await verifyToken(token, {
      secretKey: c.env.CLERK_SECRET_KEY,
    });

    if (!payload.sub) {
      return c.json({ success: false, error: 'Invalid token', code: 'INVALID_TOKEN' }, 401);
    }

    c.set('clerkUserId', payload.sub);
    await next();
  } catch {
    return c.json({ success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }, 401);
  }
});

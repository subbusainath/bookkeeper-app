import { Hono } from 'hono';
import { nanoid } from 'nanoid';
import { createResumeSchema, updateResumeSchema } from '@resume-builder/shared';
import type { AppEnv } from '../types';
import { authMiddleware } from '../middleware/auth';
import * as resumeService from '../services/resume.service';
import * as q from '../db/queries';
import { MAX_FREE_RESUMES } from '../constants';

const resumes = new Hono<AppEnv>();

resumes.use('*', authMiddleware);

// GET /api/resumes — list all resumes for the authenticated user
resumes.get('/', async (c) => {
  const clerkUserId = c.get('clerkUserId');
  const user = await q.getUserByClerkId(c.env.DB, clerkUserId);
  if (!user) return c.json({ success: false, error: 'User not found', code: 'NOT_FOUND' }, 404);

  const data = await resumeService.listResumes(c.env.DB, user.id);
  return c.json({ success: true, data });
});

// GET /api/resumes/:id
resumes.get('/:id', async (c) => {
  const clerkUserId = c.get('clerkUserId');
  const user = await q.getUserByClerkId(c.env.DB, clerkUserId);
  if (!user) return c.json({ success: false, error: 'User not found', code: 'NOT_FOUND' }, 404);

  const resume = await resumeService.getResume(c.env.DB, c.req.param('id'), user.id);
  if (!resume) return c.json({ success: false, error: 'Resume not found', code: 'NOT_FOUND' }, 404);

  return c.json({ success: true, data: resume });
});

// POST /api/resumes — create a new resume
resumes.post('/', async (c) => {
  const clerkUserId = c.get('clerkUserId');
  const user = await q.getUserByClerkId(c.env.DB, clerkUserId);
  if (!user) return c.json({ success: false, error: 'User not found', code: 'NOT_FOUND' }, 404);

  // Enforce free plan limit
  const allowed = await resumeService.canCreateResume(
    c.env.DB,
    user.id,
    user.plan,
    MAX_FREE_RESUMES,
  );
  if (!allowed) {
    return c.json(
      { success: false, error: 'Free plan limit reached. Upgrade to Pro for unlimited resumes.', code: 'PLAN_LIMIT' },
      403,
    );
  }

  const body = await c.req.json();
  const parsed = createResumeSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ success: false, error: 'Invalid input', code: 'VALIDATION_ERROR', details: parsed.error.flatten() }, 400);
  }

  const resume = await resumeService.createResume(
    c.env.DB,
    user.id,
    parsed.data,
    nanoid(),
  );

  return c.json({ success: true, data: resume }, 201);
});

// PUT /api/resumes/:id
resumes.put('/:id', async (c) => {
  const clerkUserId = c.get('clerkUserId');
  const user = await q.getUserByClerkId(c.env.DB, clerkUserId);
  if (!user) return c.json({ success: false, error: 'User not found', code: 'NOT_FOUND' }, 404);

  const body = await c.req.json();
  const parsed = updateResumeSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ success: false, error: 'Invalid input', code: 'VALIDATION_ERROR' }, 400);
  }

  const updated = await resumeService.updateResume(
    c.env.DB,
    c.req.param('id'),
    user.id,
    parsed.data,
  );

  if (!updated) {
    return c.json({ success: false, error: 'Resume not found', code: 'NOT_FOUND' }, 404);
  }

  return c.json({ success: true, data: updated });
});

// DELETE /api/resumes/:id
resumes.delete('/:id', async (c) => {
  const clerkUserId = c.get('clerkUserId');
  const user = await q.getUserByClerkId(c.env.DB, clerkUserId);
  if (!user) return c.json({ success: false, error: 'User not found', code: 'NOT_FOUND' }, 404);

  const deleted = await resumeService.deleteResume(c.env.DB, c.req.param('id'), user.id);
  if (!deleted) {
    return c.json({ success: false, error: 'Resume not found', code: 'NOT_FOUND' }, 404);
  }

  return c.json({ success: true, data: { deleted: true } });
});

export { resumes };

import { Hono } from 'hono';
import type { AppEnv } from '../types';
import * as q from '../db/queries';
import { getSignedDownloadUrl } from '../r2/storage';

const templates = new Hono<AppEnv>();

// GET /api/templates — public endpoint
templates.get('/', async (c) => {
  const result = await q.listTemplates(c.env.DB);
  return c.json({ success: true, data: result.results });
});

// GET /api/templates/:id
templates.get('/:id', async (c) => {
  const template = await q.getTemplateById(c.env.DB, c.req.param('id'));
  if (!template) {
    return c.json({ success: false, error: 'Template not found', code: 'NOT_FOUND' }, 404);
  }
  return c.json({ success: true, data: template });
});

// GET /api/templates/:id/preview — returns a signed R2 URL valid for 1 hour
templates.get('/:id/preview', async (c) => {
  const template = await q.getTemplateById(c.env.DB, c.req.param('id')) as { preview_r2_key?: string } | null;
  if (!template?.preview_r2_key) {
    return c.json({ success: false, error: 'Preview not available', code: 'NOT_FOUND' }, 404);
  }

  const url = await getSignedDownloadUrl(c.env.RESUME_BUCKET, template.preview_r2_key);
  return c.json({ success: true, data: { url } });
});

export { templates };

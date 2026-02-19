import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { secureHeaders } from 'hono/secure-headers';
import { prettyJSON } from 'hono/pretty-json';
import type { AppEnv } from './types';
import { resumes } from './routes/resumes';
import { templates } from './routes/templates';
import { exports_ } from './routes/exports';
import { webhooks } from './routes/webhooks';

const app = new Hono<AppEnv>();

// ─── Global middleware ────────────────────────────────────────────────────

app.use('*', async (c, next) => {
  const corsMiddleware = cors({
    origin: c.env.FRONTEND_URL ?? 'https://localhost:3000',
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    maxAge: 86400,
  });
  return corsMiddleware(c, next);
});

app.use('*', secureHeaders());

if (process.env.NODE_ENV !== 'production') {
  app.use('*', prettyJSON());
}

// ─── Routes ──────────────────────────────────────────────────────────────

app.route('/api/resumes', resumes);
app.route('/api/templates', templates);
app.route('/api/export', exports_);
app.route('/api/webhooks', webhooks);

// Health check
app.get('/health', (c) => c.json({ status: 'ok', timestamp: new Date().toISOString() }));

// 404 fallback
app.notFound((c) =>
  c.json({ success: false, error: 'Not found', code: 'NOT_FOUND' }, 404),
);

// Global error handler
app.onError((err, c) => {
  console.error('[Worker Error]', err);
  return c.json(
    { success: false, error: 'Internal server error', code: 'INTERNAL_ERROR' },
    500,
  );
});

export default app;

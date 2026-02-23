import { Hono } from 'hono';
import { nanoid } from 'nanoid';
import type { AppEnv } from '../types';
import { upsertUser } from '../db/queries';

const webhooks = new Hono<AppEnv>();

/**
 * POST /api/webhooks/clerk
 * Syncs Clerk user events to Cloudflare D1.
 * Verify the svix signature in production by installing the `svix` package.
 */
webhooks.post('/clerk', async (c) => {
  // ── Signature verification ──────────────────────────────────────────────
  // In production, verify the Svix signature:
  //   const wh = new Webhook(c.env.CLERK_WEBHOOK_SECRET);
  //   const payload = await wh.verify(await c.req.text(), headers);
  // ───────────────────────────────────────────────────────────────────────

  const payload = await c.req.json<{
    type: string;
    data: {
      id: string;
      email_addresses: Array<{ email_address: string }>;
      first_name?: string;
      last_name?: string;
      image_url?: string;
    };
  }>();

  const { type, data } = payload;

  if (type === 'user.created' || type === 'user.updated') {
    const email = data.email_addresses[0]?.email_address ?? '';
    const name = [data.first_name, data.last_name].filter(Boolean).join(' ');

    await upsertUser(c.env.DB, {
      id: nanoid(),
      clerkId: data.id,
      email,
      name,
      avatarUrl: data.image_url,
    });
  }

  return c.json({ success: true, data: { received: true } });
});

export { webhooks };

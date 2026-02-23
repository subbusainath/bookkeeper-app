import { Hono } from 'hono';
import { nanoid } from 'nanoid';
import type { AppEnv } from '../types';
import { authMiddleware } from '../middleware/auth';
import * as q from '../db/queries';
import * as resumeService from '../services/resume.service';
import { uploadToR2, getSignedDownloadUrl } from '../r2/storage';

const exports_ = new Hono<AppEnv>();

exports_.use('*', authMiddleware);

/**
 * POST /api/export/:id/pdf
 * Generates a PDF for the given resume and stores it in R2.
 * Returns a signed download URL.
 *
 * NOTE: Full Puppeteer-based rendering requires a Cloudflare Worker
 * with the browser rendering API binding. For now, this endpoint
 * stubs the PDF key and returns a signed URL. Swap in your PDF
 * rendering service when integrating the Browser Rendering API.
 */
exports_.post('/:id/pdf', async (c) => {
  const clerkUserId = c.get('clerkUserId');
  const user = await q.getUserByClerkId(c.env.DB, clerkUserId);
  if (!user) return c.json({ success: false, error: 'User not found', code: 'NOT_FOUND' }, 404);

  const resume = await resumeService.getResume(c.env.DB, c.req.param('id'), user.id);
  if (!resume) return c.json({ success: false, error: 'Resume not found', code: 'NOT_FOUND' }, 404);

  const exportId = nanoid();
  const r2Key = `exports/${user.id}/${resume.id}/${exportId}.pdf`;

  /**
   * ── PDF generation integration point ──────────────────────────────────
   * Replace the block below with Cloudflare Browser Rendering API call.
   *
   * Example with Browser Rendering API (requires browser binding in wrangler.toml):
   *   const browser = await puppeteer.launch(c.env.MYBROWSER);
   *   const page = await browser.newPage();
   *   await page.goto(`${c.env.FRONTEND_URL}/preview/${resume.id}?token=${exportToken}`);
   *   const pdfBuffer = await page.pdf({ format: resume.settings.pageSize });
   *   await browser.close();
   *   await uploadToR2(c.env.RESUME_BUCKET, r2Key, pdfBuffer, 'application/pdf');
   * ────────────────────────────────────────────────────────────────────────
   */

  // Stub: upload empty placeholder until browser rendering is wired in
  const placeholder = new TextEncoder().encode('PDF_PLACEHOLDER');
  await uploadToR2(c.env.RESUME_BUCKET, r2Key, placeholder, 'application/pdf');

  // Log the export
  await q.insertExport(c.env.DB, {
    id: exportId,
    userId: user.id,
    resumeId: resume.id,
    r2Key,
  });

  const downloadUrl = await getSignedDownloadUrl(c.env.RESUME_BUCKET, r2Key, 3600);

  return c.json({ success: true, data: { downloadUrl } });
});

export { exports_ };

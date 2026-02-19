/**
 * Resume business logic service.
 * Routes call these service functions — DB queries are isolated in queries.ts.
 */
import type { Resume, ResumeData, ResumeSettings } from '@resume-builder/shared';
import * as q from '../db/queries';

function parseResume(row: q.DbResume): Resume {
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    templateId: row.template_id,
    data: JSON.parse(row.data) as ResumeData,
    settings: JSON.parse(row.settings) as ResumeSettings,
    isPublic: row.is_public === 1,
    publicSlug: row.public_slug ?? undefined,
    updatedAt: row.updated_at,
    createdAt: row.created_at,
  };
}

export async function listResumes(db: D1Database, userId: string): Promise<Resume[]> {
  const result = await q.listResumesByUser(db, userId);
  return result.results.map(parseResume);
}

export async function getResume(
  db: D1Database,
  id: string,
  userId: string,
): Promise<Resume | null> {
  const row = await q.getResumeById(db, id, userId);
  return row ? parseResume(row) : null;
}

export async function createResume(
  db: D1Database,
  userId: string,
  input: { title: string; templateId: string; data: ResumeData; settings: ResumeSettings },
  id: string,
): Promise<Resume> {
  await q.insertResume(db, {
    id,
    userId,
    title: input.title,
    templateId: input.templateId,
    data: JSON.stringify(input.data),
    settings: JSON.stringify(input.settings),
  });

  const created = await q.getResumeById(db, id, userId);
  if (!created) throw new Error('Failed to create resume');
  return parseResume(created);
}

export async function updateResume(
  db: D1Database,
  id: string,
  userId: string,
  fields: {
    title?: string;
    data?: ResumeData;
    settings?: ResumeSettings;
    isPublic?: boolean;
    publicSlug?: string | null;
  },
): Promise<Resume | null> {
  await q.updateResume(db, id, userId, {
    title: fields.title,
    data: fields.data !== undefined ? JSON.stringify(fields.data) : undefined,
    settings: fields.settings !== undefined ? JSON.stringify(fields.settings) : undefined,
    isPublic: fields.isPublic,
    publicSlug: fields.publicSlug,
  });

  return getResume(db, id, userId);
}

export async function deleteResume(
  db: D1Database,
  id: string,
  userId: string,
): Promise<boolean> {
  const result = await q.deleteResume(db, id, userId);
  return (result.meta.changes ?? 0) > 0;
}

export async function canCreateResume(
  db: D1Database,
  userId: string,
  plan: string,
  FREE_LIMIT: number,
): Promise<boolean> {
  if (plan === 'pro') return true;
  const countRow = await q.countUserResumes(db, userId);
  return (countRow?.count ?? 0) < FREE_LIMIT;
}

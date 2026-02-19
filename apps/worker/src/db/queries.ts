/**
 * All D1 SQL access lives here. Routes import these functions only.
 * This is the single source of truth for all DB interactions (DRY).
 */

export interface DbUser {
  id: string;
  clerk_id: string;
  email: string;
  name: string;
  avatar_url: string | null;
  plan: 'free' | 'pro';
  created_at: string;
}

export interface DbResume {
  id: string;
  user_id: string;
  title: string;
  template_id: string;
  data: string;
  settings: string;
  is_public: 0 | 1;
  public_slug: string | null;
  updated_at: string;
  created_at: string;
}

// ─── Users ────────────────────────────────────────────────────────────────

export function upsertUser(
  db: D1Database,
  user: { id: string; clerkId: string; email: string; name: string; avatarUrl?: string },
) {
  return db
    .prepare(
      `INSERT INTO users (id, clerk_id, email, name, avatar_url)
       VALUES (?1, ?2, ?3, ?4, ?5)
       ON CONFLICT(clerk_id) DO UPDATE SET
         email = excluded.email,
         name = excluded.name,
         avatar_url = excluded.avatar_url`,
    )
    .bind(user.id, user.clerkId, user.email, user.name, user.avatarUrl ?? null)
    .run();
}

export function getUserByClerkId(db: D1Database, clerkId: string) {
  return db
    .prepare('SELECT * FROM users WHERE clerk_id = ?1')
    .bind(clerkId)
    .first<DbUser>();
}

// ─── Resumes ──────────────────────────────────────────────────────────────

export function listResumesByUser(db: D1Database, userId: string) {
  return db
    .prepare(
      'SELECT * FROM resumes WHERE user_id = ?1 ORDER BY updated_at DESC',
    )
    .bind(userId)
    .all<DbResume>();
}

export function getResumeById(db: D1Database, id: string, userId: string) {
  return db
    .prepare('SELECT * FROM resumes WHERE id = ?1 AND user_id = ?2')
    .bind(id, userId)
    .first<DbResume>();
}

export function getPublicResume(db: D1Database, slug: string) {
  return db
    .prepare('SELECT * FROM resumes WHERE public_slug = ?1 AND is_public = 1')
    .bind(slug)
    .first<DbResume>();
}

export function insertResume(
  db: D1Database,
  resume: {
    id: string;
    userId: string;
    title: string;
    templateId: string;
    data: string;
    settings: string;
  },
) {
  return db
    .prepare(
      `INSERT INTO resumes (id, user_id, title, template_id, data, settings)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6)`,
    )
    .bind(
      resume.id,
      resume.userId,
      resume.title,
      resume.templateId,
      resume.data,
      resume.settings,
    )
    .run();
}

export function updateResume(
  db: D1Database,
  id: string,
  userId: string,
  fields: {
    title?: string;
    data?: string;
    settings?: string;
    isPublic?: boolean;
    publicSlug?: string | null;
  },
) {
  const setClauses: string[] = ["updated_at = datetime('now')"];
  const bindings: unknown[] = [];
  let paramIdx = 1;

  if (fields.title !== undefined) {
    setClauses.push(`title = ?${paramIdx++}`);
    bindings.push(fields.title);
  }
  if (fields.data !== undefined) {
    setClauses.push(`data = ?${paramIdx++}`);
    bindings.push(fields.data);
  }
  if (fields.settings !== undefined) {
    setClauses.push(`settings = ?${paramIdx++}`);
    bindings.push(fields.settings);
  }
  if (fields.isPublic !== undefined) {
    setClauses.push(`is_public = ?${paramIdx++}`);
    bindings.push(fields.isPublic ? 1 : 0);
  }
  if (fields.publicSlug !== undefined) {
    setClauses.push(`public_slug = ?${paramIdx++}`);
    bindings.push(fields.publicSlug);
  }

  bindings.push(id, userId);

  return db
    .prepare(
      `UPDATE resumes SET ${setClauses.join(', ')}
       WHERE id = ?${paramIdx++} AND user_id = ?${paramIdx++}`,
    )
    .bind(...bindings)
    .run();
}

export function deleteResume(db: D1Database, id: string, userId: string) {
  return db
    .prepare('DELETE FROM resumes WHERE id = ?1 AND user_id = ?2')
    .bind(id, userId)
    .run();
}

export function countUserResumes(db: D1Database, userId: string) {
  return db
    .prepare('SELECT COUNT(*) as count FROM resumes WHERE user_id = ?1')
    .bind(userId)
    .first<{ count: number }>();
}

// ─── Templates ────────────────────────────────────────────────────────────

export function listTemplates(db: D1Database) {
  return db.prepare('SELECT * FROM templates ORDER BY created_at ASC').all();
}

export function getTemplateById(db: D1Database, id: string) {
  return db.prepare('SELECT * FROM templates WHERE id = ?1').bind(id).first();
}

// ─── Exports ──────────────────────────────────────────────────────────────

export function insertExport(
  db: D1Database,
  exp: { id: string; userId: string; resumeId: string; r2Key: string },
) {
  return db
    .prepare(
      'INSERT INTO exports (id, user_id, resume_id, r2_key) VALUES (?1, ?2, ?3, ?4)',
    )
    .bind(exp.id, exp.userId, exp.resumeId, exp.r2Key)
    .run();
}

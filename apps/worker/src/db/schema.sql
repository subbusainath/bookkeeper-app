-- Cloudflare D1 schema for Resume Builder
-- Run with: wrangler d1 execute resume-builder-db --file=src/db/schema.sql

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  clerk_id TEXT UNIQUE NOT NULL,
  email TEXT NOT NULL,
  name TEXT NOT NULL DEFAULT '',
  avatar_url TEXT,
  plan TEXT NOT NULL DEFAULT 'free' CHECK(plan IN ('free', 'pro')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS resumes (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL DEFAULT 'Untitled Resume',
  template_id TEXT NOT NULL DEFAULT 'modern-minimal',
  data TEXT NOT NULL DEFAULT '{}',       -- JSON blob (ResumeData)
  settings TEXT NOT NULL DEFAULT '{}',   -- JSON blob (ResumeSettings)
  is_public INTEGER NOT NULL DEFAULT 0,
  public_slug TEXT UNIQUE,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS templates (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL,
  thumbnail_r2_key TEXT,
  preview_r2_key TEXT,
  is_premium INTEGER NOT NULL DEFAULT 0,
  tags TEXT NOT NULL DEFAULT '[]',       -- JSON array
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS exports (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  resume_id TEXT NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
  format TEXT NOT NULL DEFAULT 'pdf',
  r2_key TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_resumes_user_id ON resumes(user_id);
CREATE INDEX IF NOT EXISTS idx_exports_user_id ON exports(user_id);
CREATE INDEX IF NOT EXISTS idx_exports_resume_id ON exports(resume_id);
CREATE INDEX IF NOT EXISTS idx_resumes_public_slug ON resumes(public_slug);

# ResumeForge

A modern, ATS-optimized resume builder built with Next.js, Cloudflare Workers, and Clerk.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15 (App Router) + TypeScript |
| UI | shadcn/ui + Tailwind CSS (Fresh Teal design) |
| Auth | Clerk |
| Backend | Cloudflare Workers + Hono.js |
| Database | Cloudflare D1 (SQLite) |
| Storage | Cloudflare R2 |
| State | Zustand |
| Validation | Zod |

## Project Structure

```
resume-builder/
├── apps/
│   ├── web/          # Next.js frontend
│   └── worker/       # Cloudflare Worker API
└── packages/
    └── shared/       # Shared TypeScript types and Zod schemas
```

## Getting Started

### Prerequisites
- Node.js >= 20
- pnpm >= 9
- Cloudflare account
- Clerk account

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment

```bash
cp apps/web/.env.example apps/web/.env.local
# Fill in your Clerk keys and Worker URL
```

### 3. Set up Cloudflare D1

```bash
wrangler d1 create resume-builder-db
# Copy the database_id into apps/worker/wrangler.toml

wrangler d1 execute resume-builder-db --file=apps/worker/src/db/schema.sql
```

### 4. Set up Cloudflare R2

```bash
wrangler r2 bucket create resume-builder-assets
```

### 5. Set Worker secrets

```bash
wrangler secret put CLERK_SECRET_KEY
wrangler secret put CLERK_PUBLISHABLE_KEY
```

### 6. Run development servers

```bash
# Frontend
pnpm dev

# Worker (in a separate terminal)
pnpm dev:worker
```

## Key Features

- **Real-time resume builder** with live preview
- **ATS-optimized templates** (6 categories)
- **Auto-save** with 2-second debounce
- **PDF export** via Cloudflare Worker
- **Clerk authentication** (email, Google, GitHub)
- **Free/Pro plans** with D1-backed enforcement
- **Secure** — CSP headers, signed R2 URLs, Zod validation, parameterized SQL

## Architecture Notes

- All SQL lives in `apps/worker/src/db/queries.ts` (DRY)
- All R2 operations go through `apps/worker/src/r2/storage.ts` (DRY)
- Shared types/schemas in `packages/shared` — consumed by both frontend and worker
- Zustand store in `apps/web/src/stores/resume-store.ts` handles all resume state mutations

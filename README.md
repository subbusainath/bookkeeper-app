# ResumeForge

A modern, ATS-optimized resume builder built with TanStack Start, Cloudflare Workers, and Clerk.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | TanStack Start (TanStack Router + Vinxi) + TypeScript |
| UI | shadcn/ui + Tailwind CSS (Fresh Teal design) |
| Auth | Clerk (`@clerk/clerk-react`) |
| Backend | Cloudflare Workers + Hono.js |
| Database | Cloudflare D1 (SQLite) |
| Storage | Cloudflare R2 |
| State | Zustand |
| Validation | Zod |

## Project Structure

```
resume-builder/
├── apps/
│   ├── web/                        # TanStack Start frontend
│   │   ├── app/
│   │   │   ├── routes/             # File-based routes (TanStack Router)
│   │   │   │   ├── __root.tsx      # Root document + ClerkProvider
│   │   │   │   ├── index.tsx       # Landing page (/)
│   │   │   │   ├── sign-in.tsx     # /sign-in
│   │   │   │   ├── sign-up.tsx     # /sign-up
│   │   │   │   ├── templates.tsx   # /templates
│   │   │   │   ├── pricing.tsx     # /pricing
│   │   │   │   ├── _authed.tsx     # Pathless auth-guard layout
│   │   │   │   ├── _authed.dashboard.tsx
│   │   │   │   ├── _authed.builder.$id.tsx
│   │   │   │   └── _authed.settings.tsx
│   │   │   ├── components/         # React components
│   │   │   ├── hooks/              # useApi, useResumes, useAutosave
│   │   │   ├── lib/                # api.ts, constants.ts, utils.ts
│   │   │   ├── stores/             # Zustand resume store
│   │   │   ├── router.tsx          # createRouter()
│   │   │   ├── client.tsx          # Client entry (hydrateRoot)
│   │   │   └── ssr.tsx             # SSR entry (createStartHandler)
│   │   └── app.config.ts           # Vinxi/TanStack Start config
│   └── worker/                     # Cloudflare Worker API
└── packages/
    └── shared/                     # Shared TypeScript types and Zod schemas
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
# VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
# VITE_WORKER_URL=https://your-worker.workers.dev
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
# Frontend (TanStack Start / Vinxi)
pnpm dev           # → http://localhost:3000

# Worker (in a separate terminal)
pnpm dev:worker    # → http://localhost:8787
```

## Key Features

- **Real-time resume builder** with live preview
- **ATS-optimized templates** (6 categories)
- **Auto-save** with 2-second debounce
- **PDF export** via Cloudflare Worker
- **Clerk authentication** (email, Google, GitHub)
- **Free/Pro plans** with D1-backed enforcement
- **SSR-ready** via TanStack Start + Vinxi

## Architecture Notes

### Frontend (TanStack Start)
- **Routing**: File-based via TanStack Router — `app/routes/` maps to URL paths
- **Auth guard**: `_authed.tsx` pathless layout uses `useAuth()` to redirect unauthenticated users
- **API client**: `lib/api.ts` exports `createApiClient(getToken)` — `useApi()` hook binds it to the current Clerk session token automatically
- **State**: Single Zustand store (`stores/resume-store.ts`) owns all resume mutations

### Backend (Cloudflare Worker)
- All SQL in `apps/worker/src/db/queries.ts` — no inline SQL in routes (DRY)
- All R2 operations via `apps/worker/src/r2/storage.ts` (DRY)
- Shared types/schemas in `packages/shared` — consumed by both frontend and worker

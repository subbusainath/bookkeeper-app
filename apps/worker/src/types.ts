export interface WorkerEnv {
  DB: D1Database;
  RESUME_BUCKET: R2Bucket;
  CLERK_SECRET_KEY: string;
  CLERK_PUBLISHABLE_KEY: string;
  FRONTEND_URL: string;
  ENVIRONMENT: string;
}

export type AppEnv = {
  Bindings: WorkerEnv;
  Variables: {
    clerkUserId: string;
  };
};

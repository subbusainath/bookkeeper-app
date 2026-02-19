export type UserPlan = 'free' | 'pro';

export interface User {
  id: string;
  clerkId: string;
  email: string;
  name: string;
  avatarUrl?: string;
  plan: UserPlan;
  createdAt: string;
}

export interface UserProfile extends User {
  resumeCount: number;
  exportCount: number;
}

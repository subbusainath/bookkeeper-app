import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { useAuth } from '@clerk/clerk-react';
import { useEffect } from 'react';
import { useRouter } from '@tanstack/react-router';
import { DashboardSidebar } from '@/components/shared/dashboard-sidebar';
import { DashboardHeader } from '@/components/shared/dashboard-header';

/**
 * Pathless layout route — all /dashboard, /builder/:id, /settings live under this.
 * Client-side auth guard using Clerk's useAuth hook.
 */
export const Route = createFileRoute('/_authed')({
  component: AuthedLayout,
});

function AuthedLayout() {
  const { isLoaded, isSignedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.navigate({ to: '/sign-in' });
    }
  }, [isLoaded, isSignedIn, router]);

  // Show nothing while Clerk initialises or while redirecting
  if (!isLoaded || !isSignedIn) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <DashboardSidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <DashboardHeader />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

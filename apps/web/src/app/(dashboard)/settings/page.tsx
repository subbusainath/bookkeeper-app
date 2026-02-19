import { currentUser } from '@clerk/nextjs/server';
import { UserProfile } from '@clerk/nextjs';

export const metadata = { title: 'Settings' };

export default async function SettingsPage() {
  const user = await currentUser();

  return (
    <div className="max-w-2xl space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-brand-900">Account settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your profile and preferences.
        </p>
      </div>

      <UserProfile
        appearance={{
          elements: {
            rootBox: 'w-full',
            card: 'rounded-2xl border border-border shadow-card bg-white',
            headerTitle: 'text-xl font-bold text-brand-900',
            formButtonPrimary: 'bg-primary hover:bg-brand-600 rounded-xl font-semibold',
            formFieldInput: 'rounded-xl border-border',
          },
        }}
      />
    </div>
  );
}

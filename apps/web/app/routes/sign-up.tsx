import { createFileRoute, Link } from '@tanstack/react-router';
import { SignUp } from '@clerk/clerk-react';
import { FileText } from 'lucide-react';

export const Route = createFileRoute('/sign-up')({
  component: SignUpPage,
  head: () => ({ meta: [{ title: 'Sign Up | ResumeForge' }] }),
});

function SignUpPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-hero-pattern py-12 px-4">
      <Link to="/" className="mb-8 flex items-center gap-2.5 font-bold text-brand-900">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
          <FileText className="h-5 w-5 text-white" />
        </div>
        <span className="text-xl">ResumeForge</span>
      </Link>
      <SignUp
        appearance={{
          elements: {
            rootBox: 'w-full max-w-md',
            card: 'rounded-2xl border border-border shadow-card-hover bg-white p-8',
            headerTitle: 'text-2xl font-bold text-brand-900',
            headerSubtitle: 'text-muted-foreground',
            formButtonPrimary: 'bg-primary hover:bg-brand-600 text-white rounded-xl font-semibold',
            formFieldInput: 'rounded-xl border-border focus:ring-2 focus:ring-ring',
            footerActionLink: 'text-primary font-medium',
          },
        }}
      />
    </div>
  );
}

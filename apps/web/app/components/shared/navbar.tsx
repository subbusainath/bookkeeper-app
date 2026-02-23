import { Link, useRouterState } from '@tanstack/react-router';
import { SignedIn, SignedOut, UserButton } from '@clerk/clerk-react';
import { FileText, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { to: '/templates', label: 'Templates' },
  { to: '/pricing', label: 'Pricing' },
] as const;

export function Navbar() {
  const { location } = useRouterState();
  const pathname = location.pathname;
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-md">
      <nav className="page-container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 font-bold text-brand-900">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <FileText className="h-4 w-4 text-white" />
          </div>
          <span className="text-lg">ResumeForge</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={cn(
                'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                pathname === to
                  ? 'bg-accent text-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <SignedOut>
            <div className="hidden items-center gap-2 md:flex">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/sign-in">Sign in</Link>
              </Button>
              <Button size="sm" asChild>
                <Link to="/sign-up">Get started</Link>
              </Button>
            </div>
          </SignedOut>

          <SignedIn>
            <Button variant="secondary" size="sm" asChild>
              <Link to="/dashboard">Dashboard</Link>
            </Button>
            <UserButton appearance={{ elements: { avatarBox: 'h-8 w-8' } }} />
          </SignedIn>

          <button
            className="rounded-lg p-2 text-foreground hover:bg-muted md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 pb-4 pt-2 md:hidden">
          {NAV_LINKS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
            >
              {label}
            </Link>
          ))}
          <div className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
            <SignedOut>
              <Button variant="outline" asChild className="w-full">
                <Link to="/sign-in">Sign in</Link>
              </Button>
              <Button asChild className="w-full">
                <Link to="/sign-up">Get started free</Link>
              </Button>
            </SignedOut>
            <SignedIn>
              <Button variant="secondary" asChild className="w-full">
                <Link to="/dashboard">Go to dashboard</Link>
              </Button>
            </SignedIn>
          </div>
        </div>
      )}
    </header>
  );
}

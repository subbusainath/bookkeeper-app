'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileText, LayoutGrid, Settings, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'My Resumes', icon: FileText },
  { href: '/templates', label: 'Templates', icon: LayoutGrid },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-white md:flex">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2.5 border-b border-border px-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
          <FileText className="h-4 w-4 text-white" />
        </div>
        <span className="font-bold text-brand-900">ResumeForge</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                  )}
                >
                  <Icon className="h-4.5 w-4.5 shrink-0" />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Upgrade prompt */}
      <div className="m-3 rounded-xl border border-brand-100 bg-brand-50 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-brand-800">
          <Star className="h-4 w-4 text-amber-500" />
          Upgrade to Pro
        </div>
        <p className="mt-1 text-xs text-brand-700/70">
          Unlimited resumes, custom links and more.
        </p>
        <Link
          href="/pricing"
          className="mt-3 block rounded-lg bg-primary px-3 py-1.5 text-center text-xs font-semibold text-white transition-colors hover:bg-brand-600"
        >
          View plans
        </Link>
      </div>
    </aside>
  );
}

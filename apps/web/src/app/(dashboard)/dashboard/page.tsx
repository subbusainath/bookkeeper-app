import { currentUser } from '@clerk/nextjs/server';
import Link from 'next/link';
import { Plus, FileText, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ResumeGrid } from '@/components/resume/resume-grid';

export default async function DashboardPage() {
  const user = await currentUser();
  const firstName = user?.firstName ?? 'there';

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-brand-900">
            Good morning, {firstName}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your resumes and track your applications.
          </p>
        </div>
        <Button asChild>
          <Link href="/templates">
            <Plus className="h-4 w-4" />
            New resume
          </Link>
        </Button>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {[
          { icon: FileText, label: 'Total resumes', value: '—', color: 'text-primary' },
          { icon: Clock, label: 'Last updated', value: '—', color: 'text-amber-500' },
          { icon: FileText, label: 'PDF exports', value: '—', color: 'text-violet-500' },
        ].map(({ icon: Icon, label, value, color }) => (
          <Card key={label}>
            <CardContent className="flex items-center gap-4 pt-5 pb-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted">
                <Icon className={`h-5 w-5 ${color}`} />
              </div>
              <div>
                <div className="text-xl font-bold text-brand-900">{value}</div>
                <div className="text-xs text-muted-foreground">{label}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Resumes list */}
      <section>
        <h2 className="mb-4 text-base font-semibold text-foreground">Your resumes</h2>
        <ResumeGrid />
      </section>
    </div>
  );
}

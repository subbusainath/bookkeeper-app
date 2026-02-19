'use client';

import { useResumeStore } from '@/stores/resume-store';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { SectionHeader } from '@/components/builder/section-header';

export function PersonalSection() {
  const { resume, updatePersonal } = useResumeStore();
  const personal = resume?.data.personal;

  if (!personal) return null;

  return (
    <div className="space-y-5">
      <SectionHeader title="Personal Information" />

      <div className="grid gap-4">
        <FormField label="Full name *">
          <Input
            value={personal.fullName}
            onChange={(e) => updatePersonal({ fullName: e.target.value })}
            placeholder="Jane Doe"
          />
        </FormField>

        <FormField label="Job title">
          <Input
            value={personal.jobTitle}
            onChange={(e) => updatePersonal({ jobTitle: e.target.value })}
            placeholder="Senior Software Engineer"
          />
        </FormField>

        <div className="grid grid-cols-2 gap-3">
          <FormField label="Email *">
            <Input
              type="email"
              value={personal.email}
              onChange={(e) => updatePersonal({ email: e.target.value })}
              placeholder="jane@example.com"
            />
          </FormField>
          <FormField label="Phone">
            <Input
              value={personal.phone}
              onChange={(e) => updatePersonal({ phone: e.target.value })}
              placeholder="+1 (555) 000-0000"
            />
          </FormField>
        </div>

        <FormField label="Location">
          <Input
            value={personal.location}
            onChange={(e) => updatePersonal({ location: e.target.value })}
            placeholder="San Francisco, CA"
          />
        </FormField>

        <FormField label="Website">
          <Input
            value={personal.website ?? ''}
            onChange={(e) => updatePersonal({ website: e.target.value })}
            placeholder="https://janedoe.dev"
          />
        </FormField>

        <div className="grid grid-cols-2 gap-3">
          <FormField label="LinkedIn">
            <Input
              value={personal.linkedin ?? ''}
              onChange={(e) => updatePersonal({ linkedin: e.target.value })}
              placeholder="linkedin.com/in/janedoe"
            />
          </FormField>
          <FormField label="GitHub">
            <Input
              value={personal.github ?? ''}
              onChange={(e) => updatePersonal({ github: e.target.value })}
              placeholder="github.com/janedoe"
            />
          </FormField>
        </div>

        <FormField label="Professional summary">
          <Textarea
            value={personal.summary}
            onChange={(e) => updatePersonal({ summary: e.target.value })}
            placeholder="A brief overview of your professional background and key strengths…"
            className="min-h-[120px]"
          />
          <p className="mt-1 text-right text-xs text-muted-foreground">
            {personal.summary.length}/1000
          </p>
        </FormField>
      </div>
    </div>
  );
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

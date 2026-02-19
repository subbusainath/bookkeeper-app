'use client';

import { Trash2, Plus } from 'lucide-react';
import { useResumeStore } from '@/stores/resume-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SectionHeader } from '@/components/builder/section-header';
import { Card, CardContent } from '@/components/ui/card';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

export function EducationSection() {
  const { resume, addEducation, updateEducation, removeEducation } = useResumeStore();
  const education = resume?.data.education ?? [];

  return (
    <div className="space-y-4">
      <SectionHeader
        title="Education"
        action={
          <Button size="sm" variant="outline" onClick={addEducation}>
            <Plus className="h-3.5 w-3.5" />
            Add
          </Button>
        }
      />

      {education.length === 0 && (
        <div className="rounded-xl border border-dashed border-border py-8 text-center">
          <p className="text-sm text-muted-foreground">No education entries yet.</p>
          <Button size="sm" variant="secondary" className="mt-3" onClick={addEducation}>
            <Plus className="h-3.5 w-3.5" />
            Add education
          </Button>
        </div>
      )}

      <div className="space-y-3">
        {education.map((entry) => (
          <Card key={entry.id}>
            <CardContent className="pt-4">
              <div className="mb-3 flex items-center justify-end">
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-7 w-7 text-muted-foreground hover:text-destructive"
                  onClick={() => removeEducation(entry.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>

              <div className="grid gap-3">
                <Field label="Institution">
                  <Input
                    value={entry.institution}
                    onChange={(e) => updateEducation(entry.id, { institution: e.target.value })}
                    placeholder="MIT"
                  />
                </Field>

                <div className="grid grid-cols-2 gap-2">
                  <Field label="Degree">
                    <Input
                      value={entry.degree}
                      onChange={(e) => updateEducation(entry.id, { degree: e.target.value })}
                      placeholder="Bachelor of Science"
                    />
                  </Field>
                  <Field label="Field of study">
                    <Input
                      value={entry.field}
                      onChange={(e) => updateEducation(entry.id, { field: e.target.value })}
                      placeholder="Computer Science"
                    />
                  </Field>
                </div>

                <Field label="Location">
                  <Input
                    value={entry.location}
                    onChange={(e) => updateEducation(entry.id, { location: e.target.value })}
                    placeholder="Cambridge, MA"
                  />
                </Field>

                <div className="grid grid-cols-2 gap-2">
                  <Field label="Start date">
                    <Input
                      type="month"
                      value={entry.startDate}
                      onChange={(e) => updateEducation(entry.id, { startDate: e.target.value })}
                    />
                  </Field>
                  <Field label="End date">
                    <Input
                      type="month"
                      value={entry.endDate}
                      onChange={(e) => updateEducation(entry.id, { endDate: e.target.value })}
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Field label="GPA (optional)">
                    <Input
                      value={entry.gpa ?? ''}
                      onChange={(e) => updateEducation(entry.id, { gpa: e.target.value })}
                      placeholder="3.9/4.0"
                    />
                  </Field>
                  <Field label="Honors (optional)">
                    <Input
                      value={entry.honors ?? ''}
                      onChange={(e) => updateEducation(entry.id, { honors: e.target.value })}
                      placeholder="Magna Cum Laude"
                    />
                  </Field>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

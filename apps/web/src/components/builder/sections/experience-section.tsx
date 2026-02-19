'use client';

import { Trash2, Plus, GripVertical } from 'lucide-react';
import { useResumeStore } from '@/stores/resume-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SectionHeader } from '@/components/builder/section-header';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export function ExperienceSection() {
  const { resume, addExperience, updateExperience, removeExperience } = useResumeStore();
  const experience = resume?.data.experience ?? [];

  return (
    <div className="space-y-4">
      <SectionHeader
        title="Work Experience"
        action={
          <Button size="sm" variant="outline" onClick={addExperience}>
            <Plus className="h-3.5 w-3.5" />
            Add
          </Button>
        }
      />

      {experience.length === 0 && (
        <div className="rounded-xl border border-dashed border-border py-8 text-center">
          <p className="text-sm text-muted-foreground">No experience added yet.</p>
          <Button size="sm" variant="secondary" className="mt-3" onClick={addExperience}>
            <Plus className="h-3.5 w-3.5" />
            Add experience
          </Button>
        </div>
      )}

      <div className="space-y-3">
        {experience.map((entry, idx) => (
          <Card key={entry.id} className="border-border">
            <CardContent className="pt-4">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <GripVertical className="h-4 w-4 cursor-grab" />
                  Position {idx + 1}
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-7 w-7 text-muted-foreground hover:text-destructive"
                  onClick={() => removeExperience(entry.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>

              <div className="grid gap-3">
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Position">
                    <Input
                      value={entry.position}
                      onChange={(e) => updateExperience(entry.id, { position: e.target.value })}
                      placeholder="Software Engineer"
                    />
                  </Field>
                  <Field label="Company">
                    <Input
                      value={entry.company}
                      onChange={(e) => updateExperience(entry.id, { company: e.target.value })}
                      placeholder="Acme Corp"
                    />
                  </Field>
                </div>

                <Field label="Location">
                  <Input
                    value={entry.location}
                    onChange={(e) => updateExperience(entry.id, { location: e.target.value })}
                    placeholder="Remote / San Francisco, CA"
                  />
                </Field>

                <div className="grid grid-cols-2 gap-2">
                  <Field label="Start date">
                    <Input
                      type="month"
                      value={entry.startDate}
                      onChange={(e) => updateExperience(entry.id, { startDate: e.target.value })}
                    />
                  </Field>
                  <Field label={entry.isCurrent ? 'Current' : 'End date'}>
                    <Input
                      type="month"
                      value={entry.endDate}
                      disabled={entry.isCurrent}
                      onChange={(e) => updateExperience(entry.id, { endDate: e.target.value })}
                    />
                  </Field>
                </div>

                <label className="flex cursor-pointer items-center gap-2 text-xs text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={entry.isCurrent}
                    onChange={(e) =>
                      updateExperience(entry.id, {
                        isCurrent: e.target.checked,
                        endDate: e.target.checked ? '' : entry.endDate,
                      })
                    }
                    className="rounded"
                  />
                  Currently working here
                </label>

                <Separator />

                <div className="space-y-2">
                  <Label className="text-xs font-medium text-muted-foreground">
                    Bullet points
                  </Label>
                  {entry.bullets.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex gap-2">
                      <Input
                        value={bullet}
                        onChange={(e) => {
                          const newBullets = [...entry.bullets];
                          newBullets[bIdx] = e.target.value;
                          updateExperience(entry.id, { bullets: newBullets });
                        }}
                        placeholder="Increased performance by 40% by…"
                        className="text-sm"
                      />
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-10 w-10 shrink-0 text-muted-foreground hover:text-destructive"
                        onClick={() => {
                          const newBullets = entry.bullets.filter((_, i) => i !== bIdx);
                          updateExperience(entry.id, { bullets: newBullets });
                        }}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  ))}
                  <Button
                    size="sm"
                    variant="ghost"
                    className="w-full text-xs text-muted-foreground"
                    onClick={() =>
                      updateExperience(entry.id, { bullets: [...entry.bullets, ''] })
                    }
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add bullet
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

'use client';

import { Trash2, Plus } from 'lucide-react';
import { useResumeStore } from '@/stores/resume-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { SectionHeader } from '@/components/builder/section-header';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

export function ProjectsSection() {
  const { resume, addProject, updateProject, removeProject } = useResumeStore();
  const projects = resume?.data.projects ?? [];

  return (
    <div className="space-y-4">
      <SectionHeader
        title="Projects"
        action={
          <Button size="sm" variant="outline" onClick={addProject}>
            <Plus className="h-3.5 w-3.5" />
            Add
          </Button>
        }
      />

      {projects.length === 0 && (
        <div className="rounded-xl border border-dashed border-border py-8 text-center">
          <p className="text-sm text-muted-foreground">Showcase your work.</p>
          <Button size="sm" variant="secondary" className="mt-3" onClick={addProject}>
            <Plus className="h-3.5 w-3.5" />
            Add project
          </Button>
        </div>
      )}

      <div className="space-y-3">
        {projects.map((project) => (
          <Card key={project.id}>
            <CardContent className="pt-4">
              <div className="mb-3 flex items-center justify-end">
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-7 w-7 text-muted-foreground hover:text-destructive"
                  onClick={() => removeProject(project.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>

              <div className="grid gap-3">
                <Field label="Project name">
                  <Input
                    value={project.name}
                    onChange={(e) => updateProject(project.id, { name: e.target.value })}
                    placeholder="My Awesome Project"
                  />
                </Field>

                <Field label="Description">
                  <Textarea
                    value={project.description}
                    onChange={(e) => updateProject(project.id, { description: e.target.value })}
                    placeholder="What does this project do?"
                    className="min-h-[80px]"
                  />
                </Field>

                <Field label="URL (optional)">
                  <Input
                    value={project.url ?? ''}
                    onChange={(e) => updateProject(project.id, { url: e.target.value })}
                    placeholder="https://github.com/you/project"
                  />
                </Field>

                <Separator />

                <div className="space-y-2">
                  <Label className="text-xs font-medium text-muted-foreground">
                    Key highlights
                  </Label>
                  {project.bullets.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex gap-2">
                      <Input
                        value={bullet}
                        onChange={(e) => {
                          const bullets = [...project.bullets];
                          bullets[bIdx] = e.target.value;
                          updateProject(project.id, { bullets });
                        }}
                        placeholder="Built with React and deployed on Cloudflare…"
                        className="text-sm"
                      />
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-10 w-10 shrink-0 hover:text-destructive"
                        onClick={() => {
                          const bullets = project.bullets.filter((_, i) => i !== bIdx);
                          updateProject(project.id, { bullets });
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
                      updateProject(project.id, { bullets: [...project.bullets, ''] })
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

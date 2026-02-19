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

export function CertificationsSection() {
  const { resume, addCertification, updateCertification, removeCertification } = useResumeStore();
  const certifications = resume?.data.certifications ?? [];

  return (
    <div className="space-y-4">
      <SectionHeader
        title="Certifications"
        action={
          <Button size="sm" variant="outline" onClick={addCertification}>
            <Plus className="h-3.5 w-3.5" />
            Add
          </Button>
        }
      />

      {certifications.length === 0 && (
        <div className="rounded-xl border border-dashed border-border py-8 text-center">
          <p className="text-sm text-muted-foreground">Add certifications and credentials.</p>
          <Button size="sm" variant="secondary" className="mt-3" onClick={addCertification}>
            <Plus className="h-3.5 w-3.5" />
            Add certification
          </Button>
        </div>
      )}

      <div className="space-y-3">
        {certifications.map((cert) => (
          <Card key={cert.id}>
            <CardContent className="pt-4">
              <div className="mb-3 flex justify-end">
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-7 w-7 hover:text-destructive"
                  onClick={() => removeCertification(cert.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>

              <div className="grid gap-3">
                <Field label="Certification name">
                  <Input
                    value={cert.name}
                    onChange={(e) => updateCertification(cert.id, { name: e.target.value })}
                    placeholder="AWS Solutions Architect Associate"
                  />
                </Field>

                <div className="grid grid-cols-2 gap-2">
                  <Field label="Issuing organization">
                    <Input
                      value={cert.issuer}
                      onChange={(e) => updateCertification(cert.id, { issuer: e.target.value })}
                      placeholder="Amazon Web Services"
                    />
                  </Field>
                  <Field label="Date issued">
                    <Input
                      type="month"
                      value={cert.date}
                      onChange={(e) => updateCertification(cert.id, { date: e.target.value })}
                    />
                  </Field>
                </div>

                <Field label="Credential URL (optional)">
                  <Input
                    value={cert.url ?? ''}
                    onChange={(e) => updateCertification(cert.id, { url: e.target.value })}
                    placeholder="https://credly.com/badges/…"
                  />
                </Field>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import Link from 'next/link';
import { ArrowLeft, Download, Eye, Loader2, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { resumeApi } from '@/lib/api';
import { useResumeStore } from '@/stores/resume-store';
import { useAutosave } from '@/hooks/use-autosave';
import { PersonalSection } from '@/components/builder/sections/personal-section';
import { ExperienceSection } from '@/components/builder/sections/experience-section';
import { EducationSection } from '@/components/builder/sections/education-section';
import { SkillsSection } from '@/components/builder/sections/skills-section';
import { ProjectsSection } from '@/components/builder/sections/projects-section';
import { CertificationsSection } from '@/components/builder/sections/certifications-section';
import { ResumePreview } from '@/components/resume/resume-preview';
import { SettingsPanel } from '@/components/builder/settings-panel';

interface BuilderClientProps {
  resumeId: string;
}

export function BuilderClient({ resumeId }: BuilderClientProps) {
  const { resume, setResume, isDirty, isSaving } = useResumeStore();
  const [isLoading, setIsLoading] = useState(true);
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');

  useAutosave();

  useEffect(() => {
    resumeApi.get(resumeId)
      .then(setResume)
      .catch(() => toast.error('Failed to load resume'))
      .finally(() => setIsLoading(false));
  }, [resumeId, setResume]);

  const handleExportPdf = async () => {
    if (!resume) return;
    try {
      toast.loading('Generating PDF…', { id: 'pdf' });
      const { downloadUrl } = await resumeApi.exportPdf(resume.id, resume.settings.pageSize);
      window.open(downloadUrl, '_blank');
      toast.success('PDF ready!', { id: 'pdf' });
    } catch {
      toast.error('PDF export failed', { id: 'pdf' });
    }
  };

  if (isLoading || !resume) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      {/* Top toolbar */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-white px-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Link>
          </Button>
          <span className="max-w-[200px] truncate text-sm font-medium text-foreground">
            {resume.title}
          </span>
          {isDirty && (
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              {isSaving ? (
                <>
                  <Loader2 className="h-3 w-3 animate-spin" />
                  Saving…
                </>
              ) : (
                <>
                  <Save className="h-3 w-3" />
                  Unsaved
                </>
              )}
            </span>
          )}
          {!isDirty && !isSaving && (
            <span className="text-xs text-emerald-600">Saved</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Mobile preview toggle */}
          <div className="flex rounded-lg border border-border bg-muted p-1 lg:hidden">
            <button
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${mobileTab === 'edit' ? 'bg-white shadow-sm' : 'text-muted-foreground'}`}
              onClick={() => setMobileTab('edit')}
            >
              Edit
            </button>
            <button
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${mobileTab === 'preview' ? 'bg-white shadow-sm' : 'text-muted-foreground'}`}
              onClick={() => setMobileTab('preview')}
            >
              <Eye className="h-3.5 w-3.5 inline mr-1" />
              Preview
            </button>
          </div>

          <Button size="sm" onClick={handleExportPdf}>
            <Download className="h-4 w-4" />
            Download PDF
          </Button>
        </div>
      </header>

      {/* Main split layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left — editor panel */}
        <div className={`flex w-full flex-col overflow-hidden lg:w-[420px] lg:shrink-0 lg:border-r lg:border-border ${mobileTab === 'preview' ? 'hidden lg:flex' : 'flex'}`}>
          <Tabs defaultValue="personal" className="flex flex-1 flex-col overflow-hidden">
            <div className="border-b border-border bg-white px-3 pt-2 pb-0">
              <TabsList className="flex h-auto gap-1 rounded-none border-none bg-transparent p-0 pb-0">
                {[
                  { value: 'personal', label: 'Info' },
                  { value: 'experience', label: 'Experience' },
                  { value: 'education', label: 'Education' },
                  { value: 'skills', label: 'Skills' },
                  { value: 'projects', label: 'Projects' },
                  { value: 'other', label: 'More' },
                  { value: 'settings', label: 'Design' },
                ].map(({ value, label }) => (
                  <TabsTrigger
                    key={value}
                    value={value}
                    className="rounded-none border-b-2 border-transparent px-3 py-2.5 text-xs font-medium data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                  >
                    {label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <div className="flex-1 overflow-y-auto">
              <TabsContent value="personal" className="m-0 p-4 focus-visible:ring-0">
                <PersonalSection />
              </TabsContent>
              <TabsContent value="experience" className="m-0 p-4 focus-visible:ring-0">
                <ExperienceSection />
              </TabsContent>
              <TabsContent value="education" className="m-0 p-4 focus-visible:ring-0">
                <EducationSection />
              </TabsContent>
              <TabsContent value="skills" className="m-0 p-4 focus-visible:ring-0">
                <SkillsSection />
              </TabsContent>
              <TabsContent value="projects" className="m-0 p-4 focus-visible:ring-0">
                <ProjectsSection />
              </TabsContent>
              <TabsContent value="other" className="m-0 p-4 focus-visible:ring-0">
                <CertificationsSection />
              </TabsContent>
              <TabsContent value="settings" className="m-0 p-4 focus-visible:ring-0">
                <SettingsPanel />
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* Right — live preview */}
        <div className={`flex-1 bg-brand-50 ${mobileTab === 'edit' ? 'hidden lg:flex' : 'flex'}`}>
          <ResumePreview resume={resume} />
        </div>
      </div>
    </div>
  );
}

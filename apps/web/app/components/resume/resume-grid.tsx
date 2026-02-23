import { Link } from '@tanstack/react-router';
import { Plus, Edit2, Download, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useResumes } from '@/hooks/use-resumes';
import { useApi } from '@/hooks/use-api';
import { formatDate } from '@/lib/utils';
import { toast } from 'sonner';

export function ResumeGrid() {
  const { resumes, isLoading, deleteResume } = useResumes();
  const { resumeApi } = useApi();

  const handleExport = async (resumeId: string, pageSize: 'A4' | 'LETTER') => {
    try {
      toast.loading('Generating PDF…', { id: 'pdf' });
      const { downloadUrl } = await resumeApi.exportPdf(resumeId, pageSize);
      window.open(downloadUrl, '_blank');
      toast.success('PDF ready!', { id: 'pdf' });
    } catch {
      toast.error('PDF export failed', { id: 'pdf' });
    }
  };

  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => <div key={i} className="h-52 animate-pulse rounded-2xl bg-muted" />)}
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {/* New resume card */}
      <Link to="/templates">
        <Card className="flex h-52 cursor-pointer flex-col items-center justify-center border-dashed transition-all hover:border-primary/50 hover:bg-brand-50/50">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50">
            <Plus className="h-6 w-6 text-primary" />
          </div>
          <p className="mt-3 font-medium text-foreground">New resume</p>
          <p className="mt-1 text-xs text-muted-foreground">Pick a template to start</p>
        </Card>
      </Link>

      {resumes.map((resume) => (
        <Card key={resume.id} className="group relative h-52 overflow-hidden hover:shadow-card-hover">
          {/* Preview placeholder */}
          <div className="absolute inset-0 bg-gradient-to-b from-brand-50 to-white">
            <div className="p-4">
              <div className="mb-2 h-3 w-32 rounded bg-brand-200" />
              <div className="mb-4 h-2 w-24 rounded bg-brand-100" />
              {[90, 75, 85].map((w, i) => (
                <div key={i} className="mb-1.5 h-1.5 rounded bg-brand-100" style={{ width: `${w}%` }} />
              ))}
            </div>
          </div>

          {/* Hover actions overlay */}
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-brand-950/80 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <div className="flex items-center gap-2 p-4">
              <Button size="sm" variant="secondary" asChild>
                <Link to="/builder/$id" params={{ id: resume.id }}>
                  <Edit2 className="h-3.5 w-3.5" /> Edit
                </Link>
              </Button>
              <Button size="sm" variant="secondary" onClick={() => handleExport(resume.id, resume.settings.pageSize)}>
                <Download className="h-3.5 w-3.5" /> PDF
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="ml-auto text-white hover:bg-white/20"
                onClick={() => deleteResume(resume.id)}
                aria-label="Delete resume"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <CardContent className="relative z-10 pb-2 pt-4">
            <div className="flex items-start justify-between">
              <div className="min-w-0">
                <p className="truncate font-semibold text-foreground">{resume.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">Updated {formatDate(resume.updatedAt)}</p>
              </div>
              <Badge variant="teal" className="shrink-0 ml-2">{resume.templateId}</Badge>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

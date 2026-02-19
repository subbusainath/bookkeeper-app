import { Badge } from '@/components/ui/badge';

const SHOWCASE_TEMPLATES = [
  {
    id: 'classic-serif',
    name: 'Classic Serif',
    category: 'Classic',
    tag: 'Law · Finance · Consulting',
    color: 'bg-slate-700',
    accent: 'bg-slate-100',
  },
  {
    id: 'modern-minimal',
    name: 'Modern Minimal',
    category: 'Modern',
    tag: 'Tech · Startups · Product',
    color: 'bg-brand-600',
    accent: 'bg-brand-50',
  },
  {
    id: 'executive',
    name: 'Executive',
    category: 'Executive',
    tag: 'C-Suite · Director · VP',
    color: 'bg-amber-700',
    accent: 'bg-amber-50',
  },
];

function TemplateMockup({ color, accent }: { color: string; accent: string }) {
  return (
    <div className="mx-auto w-full max-w-[200px] rounded-lg border border-border bg-white p-4 shadow-card">
      {/* Header bar */}
      <div className={`mb-3 h-8 rounded-md ${color}`} />
      {/* Content rows */}
      <div className={`mb-1.5 h-2 rounded ${accent}`} style={{ width: '90%' }} />
      <div className={`mb-1.5 h-2 rounded ${accent}`} style={{ width: '70%' }} />
      <div className="mb-3 h-px bg-border" />
      <div className={`mb-1.5 h-2 rounded ${accent}`} style={{ width: '40%' }} />
      <div className={`mb-1 h-1.5 rounded ${accent}`} style={{ width: '85%' }} />
      <div className={`mb-1 h-1.5 rounded ${accent}`} style={{ width: '75%' }} />
      <div className={`mb-3 h-1.5 rounded ${accent}`} style={{ width: '80%' }} />
      <div className={`mb-1.5 h-2 rounded ${accent}`} style={{ width: '35%' }} />
      <div className={`mb-1 h-1.5 rounded ${accent}`} style={{ width: '90%' }} />
      <div className={`h-1.5 rounded ${accent}`} style={{ width: '65%' }} />
    </div>
  );
}

export function TemplateShowcase() {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {SHOWCASE_TEMPLATES.map((template) => (
        <div
          key={template.id}
          className="group relative overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-card transition-all duration-200 hover:shadow-card-hover hover:-translate-y-0.5"
        >
          <TemplateMockup color={template.color} accent={template.accent} />
          <div className="mt-5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-foreground">{template.name}</span>
              <Badge variant="teal">{template.category}</Badge>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{template.tag}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

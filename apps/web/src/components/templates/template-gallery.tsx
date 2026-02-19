'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Lock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { TEMPLATE_CATEGORIES } from '@/lib/constants';

const TEMPLATES = [
  {
    id: 'modern-minimal',
    name: 'Modern Minimal',
    description: 'Clean lines and sharp hierarchy — perfect for tech, product, and startups.',
    category: 'modern',
    isPremium: false,
    color: 'bg-brand-600',
    accentColor: '#14b8a6',
    bestFor: 'Tech · Startups · Product',
  },
  {
    id: 'classic-serif',
    name: 'Classic Serif',
    description: 'Timeless and authoritative — the trusted choice for traditional industries.',
    category: 'classic',
    isPremium: false,
    color: 'bg-slate-700',
    accentColor: '#475569',
    bestFor: 'Law · Finance · Consulting',
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Bold, senior-level presence with refined typographic command.',
    category: 'executive',
    isPremium: true,
    color: 'bg-amber-800',
    accentColor: '#92400e',
    bestFor: 'C-Suite · Director · VP',
  },
  {
    id: 'two-column-pro',
    name: 'Two Column Pro',
    description: 'Compact and information-dense — ideal for technical and data roles.',
    category: 'technical',
    isPremium: false,
    color: 'bg-violet-700',
    accentColor: '#6d28d9',
    bestFor: 'Engineering · Data · DevOps',
  },
  {
    id: 'creative-edge',
    name: 'Creative Edge',
    description: 'Bold visual hierarchy with strong typographic personality.',
    category: 'creative',
    isPremium: true,
    color: 'bg-rose-600',
    accentColor: '#e11d48',
    bestFor: 'Design · Marketing · Media',
  },
  {
    id: 'compact-density',
    name: 'Compact Density',
    description: 'Fits extensive experience on one page — precision-engineered for academics.',
    category: 'academic',
    isPremium: false,
    color: 'bg-emerald-700',
    accentColor: '#059669',
    bestFor: 'Academic · Research · PhD',
  },
];

function TemplateMockup({ color, accentColor }: { color: string; accentColor: string }) {
  return (
    <div className="w-full rounded-xl bg-white p-5 shadow-card border border-border">
      <div className={`mb-3 h-9 rounded-lg ${color}`} />
      <div className="mb-1.5 h-2 rounded bg-slate-100" style={{ width: '85%' }} />
      <div className="mb-3 h-1.5 rounded bg-slate-50" style={{ width: '60%' }} />
      <div className="mb-1 h-px bg-slate-100" />
      <div className="mb-1.5 h-1.5 rounded" style={{ width: '35%', backgroundColor: accentColor, opacity: 0.7 }} />
      {[90, 75, 83].map((w, i) => (
        <div key={i} className="mb-1 h-1.5 rounded bg-slate-50" style={{ width: `${w}%` }} />
      ))}
      <div className="mb-1 mt-2 h-px bg-slate-100" />
      <div className="mb-1.5 h-1.5 rounded" style={{ width: '30%', backgroundColor: accentColor, opacity: 0.7 }} />
      {[80, 70].map((w, i) => (
        <div key={i} className="mb-1 h-1.5 rounded bg-slate-50" style={{ width: `${w}%` }} />
      ))}
    </div>
  );
}

export function TemplateGallery() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = TEMPLATES.filter(
    (t) => activeCategory === 'all' || t.category === activeCategory,
  );

  return (
    <div>
      {/* Category filters */}
      <div className="mb-8 flex flex-wrap gap-2 justify-center">
        {TEMPLATE_CATEGORIES.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setActiveCategory(id)}
            className={cn(
              'rounded-full border px-4 py-1.5 text-sm font-medium transition-all',
              activeCategory === id
                ? 'border-primary bg-primary text-white'
                : 'border-border text-muted-foreground hover:border-primary/50 hover:text-foreground bg-white',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((template) => (
          <div
            key={template.id}
            className="group relative overflow-hidden rounded-2xl border border-border bg-white shadow-card transition-all duration-200 hover:shadow-card-hover hover:-translate-y-0.5"
          >
            {template.isPremium && (
              <div className="absolute right-3 top-3 z-10">
                <Badge variant="premium">
                  <Lock className="h-3 w-3 mr-1" />
                  Pro
                </Badge>
              </div>
            )}

            <div className="p-6">
              <TemplateMockup color={template.color} accentColor={template.accentColor} />
            </div>

            <div className="border-t border-border p-5">
              <div className="mb-1 flex items-start justify-between gap-2">
                <h3 className="font-semibold text-foreground">{template.name}</h3>
                <Badge variant="teal" className="shrink-0 text-xs">
                  {template.category}
                </Badge>
              </div>
              <p className="mb-1 text-xs text-muted-foreground">{template.bestFor}</p>
              <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
                {template.description}
              </p>

              <Button size="sm" className="w-full" asChild>
                <Link href={`/sign-up?template=${template.id}`}>
                  Use this template
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

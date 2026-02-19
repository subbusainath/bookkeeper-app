'use client';

import { useResumeStore } from '@/stores/resume-store';
import { Label } from '@/components/ui/label';
import { SectionHeader } from '@/components/builder/section-header';
import { COLOR_SCHEMES, FONT_OPTIONS } from '@/lib/constants';
import { cn } from '@/lib/utils';

export function SettingsPanel() {
  const { resume, updateSettings } = useResumeStore();
  const settings = resume?.settings;

  if (!settings) return null;

  return (
    <div className="space-y-6">
      <SectionHeader title="Design & Layout" />

      {/* Color scheme */}
      <div className="space-y-3">
        <Label className="text-xs font-medium text-muted-foreground">Color scheme</Label>
        <div className="grid grid-cols-3 gap-2">
          {COLOR_SCHEMES.map((scheme) => (
            <button
              key={scheme.id}
              onClick={() => updateSettings({ colorScheme: scheme.id })}
              className={cn(
                'flex flex-col items-center gap-2 rounded-xl border p-3 text-xs font-medium transition-all',
                settings.colorScheme === scheme.id
                  ? 'border-primary bg-brand-50 text-brand-900'
                  : 'border-border text-muted-foreground hover:border-primary/50',
              )}
            >
              <div
                className="h-6 w-6 rounded-full ring-2 ring-white ring-offset-1"
                style={{ backgroundColor: scheme.primary }}
              />
              {scheme.name}
            </button>
          ))}
        </div>
      </div>

      {/* Font */}
      <div className="space-y-2">
        <Label className="text-xs font-medium text-muted-foreground">Font family</Label>
        <div className="space-y-1.5">
          {FONT_OPTIONS.map((font) => (
            <button
              key={font.id}
              onClick={() => updateSettings({ fontFamily: font.id })}
              className={cn(
                'flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-sm transition-all',
                settings.fontFamily === font.id
                  ? 'border-primary bg-brand-50 text-brand-900 font-medium'
                  : 'border-border text-muted-foreground hover:border-primary/50',
              )}
            >
              <span>{font.label}</span>
              {settings.fontFamily === font.id && (
                <div className="h-2 w-2 rounded-full bg-primary" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Font size */}
      <div className="space-y-2">
        <Label className="text-xs font-medium text-muted-foreground">Font size</Label>
        <div className="grid grid-cols-3 gap-2">
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <button
              key={size}
              onClick={() => updateSettings({ fontSize: size })}
              className={cn(
                'rounded-lg border px-3 py-2 text-xs font-medium transition-all',
                settings.fontSize === size
                  ? 'border-primary bg-brand-50 text-brand-900'
                  : 'border-border text-muted-foreground hover:border-primary/50',
              )}
            >
              {size === 'sm' ? 'Small' : size === 'md' ? 'Medium' : 'Large'}
            </button>
          ))}
        </div>
      </div>

      {/* Spacing */}
      <div className="space-y-2">
        <Label className="text-xs font-medium text-muted-foreground">Line spacing</Label>
        <div className="grid grid-cols-3 gap-2">
          {(['compact', 'normal', 'relaxed'] as const).map((spacing) => (
            <button
              key={spacing}
              onClick={() => updateSettings({ spacing })}
              className={cn(
                'rounded-lg border px-3 py-2 text-xs font-medium capitalize transition-all',
                settings.spacing === spacing
                  ? 'border-primary bg-brand-50 text-brand-900'
                  : 'border-border text-muted-foreground hover:border-primary/50',
              )}
            >
              {spacing}
            </button>
          ))}
        </div>
      </div>

      {/* Page size */}
      <div className="space-y-2">
        <Label className="text-xs font-medium text-muted-foreground">Page size</Label>
        <div className="grid grid-cols-2 gap-2">
          {(['LETTER', 'A4'] as const).map((size) => (
            <button
              key={size}
              onClick={() => updateSettings({ pageSize: size })}
              className={cn(
                'rounded-lg border px-3 py-2 text-xs font-medium transition-all',
                settings.pageSize === size
                  ? 'border-primary bg-brand-50 text-brand-900'
                  : 'border-border text-muted-foreground hover:border-primary/50',
              )}
            >
              {size === 'LETTER' ? 'US Letter' : 'A4'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

'use client';

import { Trash2, Plus, X } from 'lucide-react';
import { useState, KeyboardEvent } from 'react';
import { useResumeStore } from '@/stores/resume-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { SectionHeader } from '@/components/builder/section-header';
import { Card, CardContent } from '@/components/ui/card';

function SkillTagInput({
  items,
  onChange,
}: {
  items: string[];
  onChange: (items: string[]) => void;
}) {
  const [input, setInput] = useState('');

  const addItem = () => {
    const trimmed = input.trim();
    if (trimmed && !items.includes(trimmed)) {
      onChange([...items, trimmed]);
      setInput('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addItem();
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1.5">
        {items.map((item) => (
          <Badge
            key={item}
            variant="teal"
            className="gap-1 pr-1.5 cursor-default"
          >
            {item}
            <button
              onClick={() => onChange(items.filter((i) => i !== item))}
              className="ml-0.5 rounded-full hover:text-brand-900"
              aria-label={`Remove ${item}`}
            >
              <X className="h-3 w-3" />
            </button>
          </Badge>
        ))}
      </div>
      <div className="flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={addItem}
          placeholder="Type skill and press Enter…"
          className="text-sm"
        />
      </div>
    </div>
  );
}

export function SkillsSection() {
  const { resume, addSkillGroup, updateSkillGroup, removeSkillGroup } = useResumeStore();
  const skills = resume?.data.skills ?? [];

  return (
    <div className="space-y-4">
      <SectionHeader
        title="Skills"
        action={
          <Button size="sm" variant="outline" onClick={addSkillGroup}>
            <Plus className="h-3.5 w-3.5" />
            Add group
          </Button>
        }
      />

      {skills.length === 0 && (
        <div className="rounded-xl border border-dashed border-border py-8 text-center">
          <p className="text-sm text-muted-foreground">Group skills by category.</p>
          <Button size="sm" variant="secondary" className="mt-3" onClick={addSkillGroup}>
            <Plus className="h-3.5 w-3.5" />
            Add skill group
          </Button>
        </div>
      )}

      <div className="space-y-3">
        {skills.map((group) => (
          <Card key={group.id}>
            <CardContent className="pt-4">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex-1 pr-2">
                  <Label className="text-xs font-medium text-muted-foreground">Category</Label>
                  <Input
                    value={group.category}
                    onChange={(e) => updateSkillGroup(group.id, { category: e.target.value })}
                    placeholder="Programming Languages"
                    className="mt-1.5"
                  />
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  className="mt-5 h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive"
                  onClick={() => removeSkillGroup(group.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-muted-foreground">Skills</Label>
                <SkillTagInput
                  items={group.items}
                  onChange={(items) => updateSkillGroup(group.id, { items })}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

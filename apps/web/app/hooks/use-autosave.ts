import { useEffect, useRef } from 'react';
import { toast } from 'sonner';
import { useResumeStore } from '@/stores/resume-store';
import { useApi } from './use-api';
import { AUTOSAVE_DELAY_MS } from '@/lib/constants';

export function useAutosave() {
  const { resume, isDirty, setSaving, markSaved } = useResumeStore();
  const { resumeApi } = useApi();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!isDirty || !resume) return;

    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(async () => {
      setSaving(true);
      try {
        await resumeApi.update(resume.id, {
          title: resume.title,
          data: resume.data,
          settings: resume.settings,
        });
        markSaved();
      } catch {
        toast.error('Autosave failed — changes not saved');
        setSaving(false);
      }
    }, AUTOSAVE_DELAY_MS);

    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [isDirty, resume, resumeApi, setSaving, markSaved]);
}

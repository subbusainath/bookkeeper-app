import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import type { Resume } from '@resume-builder/shared';
import { useApi } from './use-api';

export function useResumes() {
  const { resumeApi } = useApi();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchResumes = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await resumeApi.list();
      setResumes(data);
    } catch {
      toast.error('Failed to load resumes');
    } finally {
      setIsLoading(false);
    }
  }, [resumeApi]);

  useEffect(() => { fetchResumes(); }, [fetchResumes]);

  const deleteResume = useCallback(async (id: string) => {
    try {
      await resumeApi.delete(id);
      setResumes((prev) => prev.filter((r) => r.id !== id));
      toast.success('Resume deleted');
    } catch {
      toast.error('Failed to delete resume');
    }
  }, [resumeApi]);

  const createResume = useCallback(
    async (payload: Parameters<typeof resumeApi.create>[0]) => {
      const newResume = await resumeApi.create(payload);
      setResumes((prev) => [newResume, ...prev]);
      return newResume;
    },
    [resumeApi],
  );

  return { resumes, isLoading, deleteResume, createResume, refetch: fetchResumes };
}

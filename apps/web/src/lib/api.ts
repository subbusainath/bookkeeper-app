import type { ApiResult, Resume, Template } from '@resume-builder/shared';

const WORKER_URL = process.env.NEXT_PUBLIC_WORKER_URL ?? '';

async function fetchWithAuth<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const url = `${WORKER_URL}${path}`;

  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    credentials: 'include',
  });

  const result: ApiResult<T> = await res.json();

  if (!result.success) {
    throw new Error(result.error ?? 'An unexpected error occurred');
  }

  return result.data;
}

// Resumes
export const resumeApi = {
  list: () => fetchWithAuth<Resume[]>('/api/resumes'),

  get: (id: string) => fetchWithAuth<Resume>(`/api/resumes/${id}`),

  create: (payload: Pick<Resume, 'title' | 'templateId' | 'data' | 'settings'>) =>
    fetchWithAuth<Resume>('/api/resumes', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  update: (id: string, payload: Partial<Pick<Resume, 'title' | 'data' | 'settings' | 'isPublic'>>) =>
    fetchWithAuth<Resume>(`/api/resumes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  delete: (id: string) =>
    fetchWithAuth<{ deleted: boolean }>(`/api/resumes/${id}`, {
      method: 'DELETE',
    }),

  exportPdf: (id: string, pageSize: 'A4' | 'LETTER' = 'LETTER') =>
    fetchWithAuth<{ downloadUrl: string }>(`/api/export/${id}/pdf`, {
      method: 'POST',
      body: JSON.stringify({ pageSize }),
    }),
};

// Templates
export const templateApi = {
  list: () => fetchWithAuth<Template[]>('/api/templates'),

  get: (id: string) => fetchWithAuth<Template>(`/api/templates/${id}`),

  getPreviewUrl: (id: string) =>
    fetchWithAuth<{ url: string }>(`/api/templates/${id}/preview`),
};

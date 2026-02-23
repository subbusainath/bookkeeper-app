import type { ApiResult, Resume, Template } from '@resume-builder/shared';
import { WORKER_URL } from './constants';

type GetToken = () => Promise<string | null>;

/**
 * Factory that creates a typed API client bound to a Clerk token getter.
 * Call createApiClient(getToken) once per hook invocation — avoids
 * re-creating functions on every render (used via useMemo in useApi hook).
 */
export function createApiClient(getToken: GetToken) {
  async function fetchWithAuth<T>(path: string, options: RequestInit = {}): Promise<T> {
    const token = await getToken();

    const res = await fetch(`${WORKER_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });

    const result: ApiResult<T> = await res.json();

    if (!result.success) {
      throw new Error((result as { error?: string }).error ?? 'Unexpected error');
    }

    return (result as { data: T }).data;
  }

  const resumeApi = {
    list: () => fetchWithAuth<Resume[]>('/api/resumes'),
    get: (id: string) => fetchWithAuth<Resume>(`/api/resumes/${id}`),
    create: (payload: Pick<Resume, 'title' | 'templateId' | 'data' | 'settings'>) =>
      fetchWithAuth<Resume>('/api/resumes', { method: 'POST', body: JSON.stringify(payload) }),
    update: (id: string, payload: Partial<Pick<Resume, 'title' | 'data' | 'settings' | 'isPublic'>>) =>
      fetchWithAuth<Resume>(`/api/resumes/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
    delete: (id: string) =>
      fetchWithAuth<{ deleted: boolean }>(`/api/resumes/${id}`, { method: 'DELETE' }),
    exportPdf: (id: string, pageSize: 'A4' | 'LETTER' = 'LETTER') =>
      fetchWithAuth<{ downloadUrl: string }>(`/api/export/${id}/pdf`, {
        method: 'POST',
        body: JSON.stringify({ pageSize }),
      }),
  };

  const templateApi = {
    list: () => fetchWithAuth<Template[]>('/api/templates'),
    get: (id: string) => fetchWithAuth<Template>(`/api/templates/${id}`),
    getPreviewUrl: (id: string) =>
      fetchWithAuth<{ url: string }>(`/api/templates/${id}/preview`),
  };

  return { resumeApi, templateApi };
}

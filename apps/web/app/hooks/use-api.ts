import { useMemo } from 'react';
import { useAuth } from '@clerk/clerk-react';
import { createApiClient } from '@/lib/api';

/**
 * Returns a typed API client that automatically attaches the
 * current Clerk session token to every request.
 */
export function useApi() {
  const { getToken } = useAuth();
  return useMemo(() => createApiClient(getToken), [getToken]);
}

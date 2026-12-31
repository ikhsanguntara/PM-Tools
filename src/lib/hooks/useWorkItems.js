'use client';

import useSWR from 'swr';
import { getWorkItems } from '@/lib/firebase/firestore';

export function useWorkItems(projectId) {
  const { data, error, isLoading, mutate } = useSWR(
    projectId ? `workItems-${projectId}` : null,
    () => getWorkItems(projectId)
  );
  return { workItems: data || [], error, isLoading, mutate };
}

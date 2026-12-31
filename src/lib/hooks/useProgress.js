'use client';

import useSWR from 'swr';
import { getWeeks, getProjectSummary } from '@/lib/firebase/firestore';

export function useWeeks(projectId) {
  const { data, error, isLoading, mutate } = useSWR(
    projectId ? `weeks-${projectId}` : null,
    () => getWeeks(projectId)
  );
  return { weeks: data || [], error, isLoading, mutate };
}

export function useProjectSummary(projectId) {
  const { data, error, isLoading, mutate } = useSWR(
    projectId ? `summary-${projectId}` : null,
    () => getProjectSummary(projectId)
  );
  return { summary: data, error, isLoading, mutate };
}

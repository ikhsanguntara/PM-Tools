'use client';

import useSWR from 'swr';
import { getKanbanColumns } from '@/lib/firebase/firestore';

export function useKanbanColumns(projectId) {
  const { data, error, isLoading, mutate } = useSWR(
    projectId ? `kanban-${projectId}` : null,
    () => getKanbanColumns(projectId)
  );
  return { columns: data || [], error, isLoading, mutate };
}

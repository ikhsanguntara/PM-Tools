'use client';

import useSWR from 'swr';
import { getProject, getProjects } from '@/lib/firebase/firestore';

export function useProjects() {
  const { data, error, isLoading, mutate } = useSWR('projects', getProjects);
  return { projects: data || [], error, isLoading, mutate };
}

export function useProject(projectId) {
  const { data, error, isLoading, mutate } = useSWR(
    projectId ? `project-${projectId}` : null,
    () => getProject(projectId)
  );
  return { project: data, error, isLoading, mutate };
}

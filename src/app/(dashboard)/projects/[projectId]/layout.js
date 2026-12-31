'use client';
import { useState, useEffect, use } from 'react';
import ProjectTabs from '@/components/layout/ProjectTabs';
import { Building2, Calendar, MapPin } from 'lucide-react';
import Skeleton from '@/components/ui/Skeleton';

// Mock hook
const useProject = (id) => {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    setData({
      id: id || 'obba-jjajang-prinsen',
      name: 'Obba Jjajang Prinsen',
      location: 'Mangga Besar - Jakarta Barat',
      client: 'PT Obba Jjajang Indonesia',
      contractor: 'PT. Atlas Jaya Konstruksi',
      period: '20 Jul 2026 - 27 Sep 2026'
    });
  }, [id]);

  return { project: data, isLoading: !data };
};

export default function ProjectLayout({ children, params }) {
  const resolvedParams = params && typeof params.then === 'function' ? use(params) : params;
  const projectId = resolvedParams?.projectId || 'obba-jjajang-prinsen';
  const { project, isLoading } = useProject(projectId);

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-300">
      <div className="mb-6">
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-96" />
          </div>
        ) : (
          <div>
            <h1 className="text-2xl font-bold text-foreground">{project.name}</h1>
            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-text-muted">
              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {project.location}</span>
              <span className="w-1 h-1 rounded-full bg-border" />
              <span className="flex items-center gap-1.5"><Building2 className="w-4 h-4" /> {project.contractor}</span>
              <span className="w-1 h-1 rounded-full bg-border" />
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {project.period}</span>
            </div>
          </div>
        )}
      </div>

      <ProjectTabs projectId={projectId} />

      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}

'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function ProjectTabs({ projectId }) {
  const pathname = usePathname();

  const tabs = [
    { id: 'overview', label: 'Overview', href: `/projects/${projectId}` },
    { id: 'schedule', label: 'Schedule', href: `/projects/${projectId}/schedule` },
    { id: 'gantt', label: 'Gantt Chart', href: `/projects/${projectId}/gantt` },
    { id: 'kanban', label: 'Kanban', href: `/projects/${projectId}/kanban` },
    { id: 'tracker', label: 'Tracker', href: `/projects/${projectId}/tracker` },
    { id: 'settings', label: 'Settings', href: `/projects/${projectId}/settings` },
  ];

  return (
    <div className="w-full border-b border-border overflow-x-auto custom-scrollbar mb-6">
      <div className="flex min-w-max">
        {tabs.map((tab) => {
          // Exact match for overview, prefix match for others
          const isActive = tab.id === 'overview' 
            ? pathname === tab.href 
            : pathname.startsWith(tab.href);

          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={`relative px-4 py-3 text-sm font-medium transition-smooth ${
                isActive 
                  ? 'text-accent-orange' 
                  : 'text-text-muted hover:text-foreground hover:bg-sidebar/50'
              }`}
            >
              {tab.label}
              {isActive && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-orange rounded-t-full" />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

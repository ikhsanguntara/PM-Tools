'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, FolderKanban, CalendarDays, BarChart3, 
  Columns3, TrendingUp, Upload, Settings, ChevronLeft, ChevronRight
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export default function Sidebar({ projectId }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();

  const mainLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/projects', label: 'Proyek', icon: FolderKanban },
  ];

  const projectLinks = [
    { href: projectId ? `/projects/${projectId}/schedule` : '#', label: 'Schedule', icon: CalendarDays },
    { href: projectId ? `/projects/${projectId}/gantt` : '#', label: 'Gantt Chart', icon: BarChart3 },
    { href: projectId ? `/projects/${projectId}/kanban` : '#', label: 'Kanban', icon: Columns3 },
    { href: projectId ? `/projects/${projectId}/tracker` : '#', label: 'Tracker', icon: TrendingUp },
  ];

  const bottomLinks = [
    { href: '/import', label: 'Import', icon: Upload },
    { href: '/settings', label: 'Settings', icon: Settings },
  ];

  const NavItem = ({ href, label, icon: Icon, disabled }) => {
    const isActive = pathname === href || pathname.startsWith(href + '/');
    
    if (disabled) {
      return (
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-muted/50 cursor-not-allowed mx-2">
          <Icon className="w-5 h-5 flex-shrink-0" />
          {!isCollapsed && <span className="text-sm font-medium whitespace-nowrap truncate">{label}</span>}
        </div>
      );
    }

    return (
      <Link 
        href={href}
        className={`flex items-center gap-3 px-3 py-2 rounded-lg mx-2 transition-smooth group ${
          isActive 
            ? 'bg-accent-orange/10 text-accent-orange border-l-4 border-accent-orange' 
            : 'text-text-muted hover:bg-card-hover hover:text-foreground border-l-4 border-transparent'
        }`}
        title={isCollapsed ? label : ''}
      >
        <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-accent-orange' : 'group-hover:text-foreground'}`} />
        {!isCollapsed && <span className="text-sm font-medium whitespace-nowrap truncate">{label}</span>}
      </Link>
    );
  };

  return (
    <aside 
      className={`bg-sidebar border-r border-border h-screen flex flex-col transition-all duration-300 ${
        isCollapsed ? 'w-[72px]' : 'w-64'
      }`}
    >
      <div className="flex items-center justify-between p-4 h-16 border-b border-border">
        {!isCollapsed && (
          <div className="flex items-center gap-2 text-accent-orange font-bold text-lg overflow-hidden">
            <LayoutDashboard className="w-6 h-6 flex-shrink-0" />
            <span className="truncate">PM Tools</span>
          </div>
        )}
        {isCollapsed && (
          <LayoutDashboard className="w-6 h-6 text-accent-orange mx-auto" />
        )}
        
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`p-1.5 rounded-md hover:bg-card-hover text-text-muted transition-smooth ${isCollapsed ? 'hidden' : 'block'}`}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 py-6 overflow-y-auto custom-scrollbar flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          {mainLinks.map(link => (
            <NavItem key={link.label} {...link} />
          ))}
        </div>

        <div className="flex flex-col gap-1">
          {!isCollapsed && (
            <div className="px-5 py-2 text-xs font-semibold text-text-muted/70 uppercase tracking-wider">
              {projectId ? 'Menu Proyek' : 'Pilih Proyek'}
            </div>
          )}
          {projectLinks.map(link => (
            <NavItem key={link.label} {...link} disabled={!projectId} />
          ))}
        </div>

        <div className="flex flex-col gap-1 mt-auto">
          {bottomLinks.map(link => (
            <NavItem key={link.label} {...link} />
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-border flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-accent-blue/20 text-accent-blue flex items-center justify-center font-bold flex-shrink-0">
          {user?.displayName?.[0] || 'U'}
        </div>
        {!isCollapsed && (
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-medium text-foreground truncate">{user?.displayName || 'User'}</span>
            <span className="text-xs text-text-muted truncate">{user?.role || 'Role'}</span>
          </div>
        )}
      </div>
    </aside>
  );
}

'use client';
import { useState, useEffect } from 'react';
import { Menu, Search, Bell, LogOut, User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { usePathname } from 'next/navigation';

export default function Topbar({ onMenuClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, logout } = useAuth();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Simple title generator based on path
  const getPageTitle = () => {
    if (pathname.includes('/projects/new')) return 'Buat Proyek Baru';
    if (pathname.includes('/projects/')) return 'Detail Proyek';
    if (pathname.includes('/projects')) return 'Semua Proyek';
    if (pathname.includes('/dashboard')) return 'Dashboard';
    if (pathname.includes('/settings')) return 'Settings';
    return 'Dashboard';
  };

  return (
    <header 
      className={`sticky top-0 z-40 w-full h-16 flex items-center justify-between px-4 transition-all duration-200 border-b ${
        scrolled 
          ? 'bg-background/80 backdrop-blur-md border-border' 
          : 'bg-background border-transparent'
      }`}
    >
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="md:hidden p-2 -ml-2 text-text-muted hover:text-foreground hover:bg-sidebar rounded-md"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-semibold text-foreground hidden sm:block">
          {getPageTitle()}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden md:block w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input 
            type="text" 
            placeholder="Cari..." 
            className="w-full bg-sidebar border border-border rounded-full pl-9 pr-4 py-1.5 text-sm focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-smooth text-foreground"
          />
        </div>

        <button className="relative p-2 text-text-muted hover:text-foreground hover:bg-sidebar rounded-full transition-smooth">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-orange rounded-full border border-background"></span>
        </button>

        <div className="relative">
          <button 
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 p-1 pl-2 pr-1 rounded-full hover:bg-sidebar transition-smooth border border-transparent hover:border-border"
          >
            <div className="w-7 h-7 rounded-full bg-accent-blue/20 text-accent-blue flex items-center justify-center font-bold text-xs">
              {user?.displayName?.[0] || 'U'}
            </div>
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-xl shadow-xl py-1 animate-in fade-in slide-in-from-top-2">
              <div className="px-4 py-2 border-b border-border mb-1">
                <p className="text-sm font-medium text-foreground truncate">{user?.displayName || 'User'}</p>
                <p className="text-xs text-text-muted truncate">{user?.email}</p>
              </div>
              <button 
                onClick={() => { setDropdownOpen(false); /* goto profile */ }}
                className="w-full text-left px-4 py-2 text-sm text-text-muted hover:bg-sidebar hover:text-foreground flex items-center gap-2"
              >
                <User className="w-4 h-4" /> Profil
              </button>
              <button 
                onClick={() => {
                  setDropdownOpen(false);
                  logout();
                }}
                className="w-full text-left px-4 py-2 text-sm text-danger hover:bg-danger/10 flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" /> Keluar
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

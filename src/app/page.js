'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Building2, BarChart3, Kanban, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) router.push('/dashboard');
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent-orange"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col items-center justify-center">
      {/* Decorative background */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent-blue/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent-orange/10 blur-[120px] pointer-events-none" />

      <main className="z-10 flex flex-col items-center max-w-5xl mx-auto px-6 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8">
          <span className="w-2 h-2 rounded-full bg-success animate-pulse-dot"></span>
          <span className="text-sm font-medium text-text-muted">Sistem Manajemen Konstruksi Cerdas</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          <span className="gradient-text">PM Tools</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-text-muted mb-12 max-w-2xl mx-auto">
          Platform Manajemen Proyek Konstruksi yang terintegrasi. Pantau jadwal, kemajuan, dan sumber daya dalam satu tempat.
        </p>

        <Link 
          href="/login" 
          className="bg-accent-orange hover:bg-orange-600 text-white font-semibold py-4 px-10 rounded-xl transition-smooth glow-orange text-lg flex items-center gap-2 mb-20"
        >
          Masuk ke Dashboard
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          <FeatureCard 
            icon={<Calendar className="w-8 h-8 text-accent-blue" />}
            title="Schedule"
            desc="Kelola jadwal proyek dengan akurat dan real-time"
          />
          <FeatureCard 
            icon={<BarChart3 className="w-8 h-8 text-accent-orange" />}
            title="Gantt Chart"
            desc="Visualisasi linimasa pekerjaan konstruksi secara komprehensif"
          />
          <FeatureCard 
            icon={<Kanban className="w-8 h-8 text-success" />}
            title="Kanban Board"
            desc="Lacak status pekerjaan dari perencanaan hingga selesai"
          />
          <FeatureCard 
            icon={<Building2 className="w-8 h-8 text-warning" />}
            title="Progress Tracker"
            desc="Pantau kurva S dan deviasi progres aktual vs rencana"
          />
        </div>
      </main>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="glass-card p-6 flex flex-col items-center text-center transition-smooth hover:translate-y-[-4px] hover:border-accent-blue/50 group">
      <div className="p-4 rounded-2xl bg-sidebar mb-4 group-hover:scale-110 transition-smooth">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2 text-foreground">{title}</h3>
      <p className="text-sm text-text-muted">{desc}</p>
    </div>
  );
}

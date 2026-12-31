'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Building2, FolderKanban, TrendingUp, AlertCircle, Plus, MapPin } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';
import Button from '@/components/ui/Button';

// Mock hook since useProjects isn't implemented
const useProjects = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setData([
      { id: 'obba-jjajang-prinsen', name: 'Obba Jjajang Prinsen', location: 'Mangga Besar - Jakarta Barat', progress: 48, status: 'On Schedule' },
      { id: '2', name: 'Apartemen Green View', location: 'Tangerang', progress: 12, status: 'Behind Schedule' },
      { id: '3', name: 'Pabrik Perakitan Otomotif', location: 'Karawang', progress: 88, status: 'Ahead' },
    ]);
    setLoading(false);
  }, []);

  return { projects: data, isLoading: loading };
};

export default function Dashboard() {
  const { projects, isLoading } = useProjects();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-accent-orange"></div>
      </div>
    );
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'On Schedule': return <Badge variant="success" dot>On Schedule</Badge>;
      case 'Behind Schedule': return <Badge variant="danger" dot>Behind Schedule</Badge>;
      case 'Ahead': return <Badge variant="info" dot>Ahead</Badge>;
      default: return <Badge variant="default" dot>{status}</Badge>;
    }
  };

  const getProgressColor = (status) => {
    if (status === 'Behind Schedule') return 'danger';
    if (status === 'Ahead') return 'blue';
    return 'success';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Overview</h1>
          <p className="text-text-muted text-sm mt-1">Ringkasan seluruh proyek aktif Anda.</p>
        </div>
        <Link href="/projects/new">
          <Button icon={<Plus className="w-4 h-4" />}>Buat Proyek Baru</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5 flex items-start gap-4">
          <div className="p-3 bg-accent-blue/10 text-accent-blue rounded-xl"><Building2 className="w-6 h-6" /></div>
          <div>
            <p className="text-sm text-text-muted">Total Proyek</p>
            <p className="text-2xl font-bold text-foreground">{projects.length}</p>
          </div>
        </Card>
        <Card className="p-5 flex items-start gap-4">
          <div className="p-3 bg-success/10 text-success rounded-xl"><FolderKanban className="w-6 h-6" /></div>
          <div>
            <p className="text-sm text-text-muted">Proyek Aktif</p>
            <p className="text-2xl font-bold text-foreground">{projects.length}</p>
          </div>
        </Card>
        <Card className="p-5 flex items-start gap-4">
          <div className="p-3 bg-accent-orange/10 text-accent-orange rounded-xl"><TrendingUp className="w-6 h-6" /></div>
          <div>
            <p className="text-sm text-text-muted">Rata-rata Progress</p>
            <p className="text-2xl font-bold text-foreground">
              {Math.round(projects.reduce((a, b) => a + b.progress, 0) / (projects.length || 1))}%
            </p>
          </div>
        </Card>
        <Card className="p-5 flex items-start gap-4">
          <div className="p-3 bg-danger/10 text-danger rounded-xl"><AlertCircle className="w-6 h-6" /></div>
          <div>
            <p className="text-sm text-text-muted">Perlu Perhatian</p>
            <p className="text-2xl font-bold text-foreground">
              {projects.filter(p => p.status === 'Behind Schedule').length}
            </p>
          </div>
        </Card>
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-semibold text-foreground mb-4">Proyek Terbaru</h2>
        
        {projects.length === 0 ? (
          <Card className="p-12 flex flex-col items-center justify-center text-center border-dashed border-2">
            <FolderKanban className="w-16 h-16 text-text-muted/30 mb-4" />
            <h3 className="text-lg font-medium text-foreground">Belum ada proyek</h3>
            <p className="text-sm text-text-muted max-w-md mt-2 mb-6">Mulai dengan membuat proyek baru atau mengimpor data proyek dari format Excel (RAB/Kurva S).</p>
            <Link href="/projects/new">
              <Button icon={<Plus className="w-4 h-4" />}>Buat Proyek Pertama</Button>
            </Link>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {projects.map(project => (
              <Link href={`/projects/${project.id}`} key={project.id}>
                <Card hover className="p-5 flex flex-col gap-4 group">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-foreground group-hover:text-accent-blue transition-smooth">{project.name}</h3>
                      <div className="flex items-center gap-1.5 text-xs text-text-muted mt-1">
                        <MapPin className="w-3 h-3" /> {project.location}
                      </div>
                    </div>
                    {getStatusBadge(project.status)}
                  </div>
                  
                  <div className="mt-2">
                    <ProgressBar 
                      value={project.progress} 
                      color={getProgressColor(project.status)} 
                      showLabel 
                    />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

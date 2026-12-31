'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, Search, Filter, Calendar, Building, MapPin } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

// Mock hook
const useProjects = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setData([
      { id: 'obba-jjajang-prinsen', name: 'Obba Jjajang Prinsen', location: 'Mangga Besar - Jakarta Barat', client: 'PT Obba Jjajang Indonesia', period: '20 Jul 2026 - 27 Sep 2026', progress: 48, status: 'On Schedule' },
      { id: '2', name: 'Apartemen Green View', location: 'Tangerang', client: 'Green Land Corp', period: 'Mar 2023 - Mar 2025', progress: 12, status: 'Behind Schedule' },
      { id: '3', name: 'Pabrik Perakitan Otomotif', location: 'Karawang', client: 'Auto Indo Manufaktur', period: 'Jun 2022 - Jun 2024', progress: 88, status: 'Ahead' },
    ]);
    setLoading(false);
  }, []);

  return { projects: data, isLoading: loading };
};

export default function ProjectsList() {
  const { projects, isLoading } = useProjects();
  const [searchTerm, setSearchTerm] = useState('');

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

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Semua Proyek</h1>
          <p className="text-text-muted text-sm mt-1">Kelola dan pantau seluruh proyek konstruksi Anda.</p>
        </div>
        <Link href="/projects/new">
          <Button icon={<Plus className="w-4 h-4" />}>Proyek Baru</Button>
        </Link>
      </div>

      <Card className="p-4 flex flex-col md:flex-row gap-4 items-center bg-sidebar/50 backdrop-blur-none">
        <div className="w-full md:w-96">
          <Input 
            icon={<Search className="w-4 h-4" />}
            placeholder="Cari nama atau lokasi proyek..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="secondary" icon={<Filter className="w-4 h-4" />} className="w-full md:w-auto">
          Filter
        </Button>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredProjects.map(project => (
          <Link href={`/projects/${project.id}`} key={project.id}>
            <Card hover className="p-6 flex flex-col gap-5 group h-full">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-accent-orange transition-smooth line-clamp-1">{project.name}</h3>
                  <div className="flex flex-col gap-1.5 mt-2">
                    <div className="flex items-center gap-2 text-sm text-text-muted">
                      <MapPin className="w-4 h-4 text-accent-blue/70" /> {project.location}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-text-muted">
                      <Building className="w-4 h-4 text-accent-orange/70" /> Klien: {project.client}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-text-muted">
                      <Calendar className="w-4 h-4 text-success/70" /> {project.period}
                    </div>
                  </div>
                </div>
                <div className="shrink-0">{getStatusBadge(project.status)}</div>
              </div>
              
              <div className="mt-auto pt-4 border-t border-border">
                <ProgressBar 
                  value={project.progress} 
                  color={project.status === 'Behind Schedule' ? 'danger' : project.status === 'Ahead' ? 'blue' : 'success'}
                  showLabel 
                />
              </div>
            </Card>
          </Link>
        ))}
        {filteredProjects.length === 0 && (
          <div className="col-span-full py-12 text-center text-text-muted">
            Tidak ada proyek yang sesuai dengan pencarian Anda.
          </div>
        )}
      </div>
    </div>
  );
}

'use client';
import { useState, useEffect } from 'react';
import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';
import Badge from '@/components/ui/Badge';
import { AlertTriangle, CheckCircle, Clock } from 'lucide-react';

export default function ProjectOverview() {
  const [data, setData] = useState(null);

  useEffect(() => {
    // mock fetch stats
    setTimeout(() => {
      setData({
        progress: {
          plan: 48.5,
          actual: 45.2,
          deviation: -3.3
        },
        categories: [
          { name: 'Pekerjaan Persiapan', weight: 5, actual: 5, plan: 5 },
          { name: 'Pekerjaan Tanah & Pondasi', weight: 15, actual: 15, plan: 15 },
          { name: 'Pekerjaan Struktur', weight: 40, actual: 20, plan: 25 },
          { name: 'Pekerjaan Arsitektur', weight: 25, actual: 5, plan: 3.5 },
          { name: 'Pekerjaan MEP', weight: 15, actual: 0.2, plan: 0 },
        ],
        alerts: [
          { id: 1, type: 'warning', msg: 'Pengecoran plat lantai 3 terlambat 2 hari dari jadwal.' },
          { id: 2, type: 'danger', msg: 'Material besi beton untuk kolom belum tiba di site.' }
        ]
      });
    }, 600);
  }, []);

  if (!data) {
    return (
      <div className="flex items-center justify-center h-40">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-accent-orange"></div>
      </div>
    );
  }

  const { progress, categories, alerts } = data;

  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5">
          <p className="text-sm text-text-muted">Total Bobot</p>
          <p className="text-2xl font-bold text-foreground">100%</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-text-muted">Progress Rencana</p>
          <p className="text-2xl font-bold text-accent-blue">{progress.plan}%</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-text-muted">Progress Aktual</p>
          <p className="text-2xl font-bold text-success">{progress.actual}%</p>
        </Card>
        <Card className={`p-5 ${progress.deviation < 0 ? 'border-danger/30' : ''}`}>
          <p className="text-sm text-text-muted">Deviasi</p>
          <p className={`text-2xl font-bold ${progress.deviation < 0 ? 'text-danger' : 'text-success'}`}>
            {progress.deviation > 0 ? '+' : ''}{progress.deviation}%
          </p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Progress per Category */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Progress per Kategori Pekerjaan</h2>
          <Card className="p-6">
            <div className="space-y-6">
              {categories.map((cat, i) => {
                const percentageActual = (cat.actual / cat.weight) * 100;
                const percentagePlan = (cat.plan / cat.weight) * 100;
                const dev = cat.actual - cat.plan;

                return (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-foreground">{cat.name} <span className="text-text-muted text-xs font-normal">(Bobot: {cat.weight}%)</span></span>
                      <span className="text-text-muted">
                        Aktual: <span className="text-success font-medium">{cat.actual}%</span> | Rencana: <span className="text-accent-blue">{cat.plan}%</span>
                      </span>
                    </div>
                    <div className="relative h-2 w-full bg-sidebar rounded-full overflow-hidden">
                      {/* Plan bar (background indicator) */}
                      <div 
                        className="absolute top-0 left-0 h-full bg-accent-blue/30 rounded-full"
                        style={{ width: `${percentagePlan}%` }}
                      />
                      {/* Actual bar */}
                      <div 
                        className={`absolute top-0 left-0 h-full rounded-full transition-all duration-1000 ${
                          dev < 0 ? 'bg-warning' : 'bg-success'
                        }`}
                        style={{ width: `${percentageActual}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Alerts & Notifications */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Peringatan</h2>
          <Card className="p-6">
            {alerts.length > 0 ? (
              <div className="space-y-3">
                {alerts.map(alert => (
                  <div key={alert.id} className={`p-3 rounded-lg flex gap-3 text-sm border ${
                    alert.type === 'danger' ? 'bg-danger/10 border-danger/20 text-danger' : 'bg-warning/10 border-warning/20 text-warning'
                  }`}>
                    {alert.type === 'danger' ? <AlertTriangle className="w-5 h-5 flex-shrink-0" /> : <Clock className="w-5 h-5 flex-shrink-0" />}
                    <p>{alert.msg}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-text-muted flex flex-col items-center">
                <CheckCircle className="w-12 h-12 text-success/50 mb-3" />
                <p>Tidak ada masalah saat ini.<br/>Semua pekerjaan sesuai rencana.</p>
              </div>
            )}
          </Card>

          <Card className="p-6 glow-blue mt-4">
            <h3 className="font-semibold text-foreground mb-2">Mini S-Curve</h3>
            <div className="h-40 w-full bg-sidebar/50 rounded flex items-center justify-center border border-border/50 text-text-muted text-sm">
              [ Grafik S-Curve ditampilkan di Tracker ]
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

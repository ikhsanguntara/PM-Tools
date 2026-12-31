'use client';

import React from 'react';
import GanttChart from '@/components/gantt/GanttChart';
import { seedWorkItems, seedWeeks } from '../../../../../../seed/seedData';

export default function GanttPage({ params }) {
  const formattedWeeks = seedWeeks.map(w => ({
    id: `W${w.minggu_ke}`,
    label: `W${w.minggu_ke}`,
    month: w.bulan,
    dates: w.tanggal_mulai.substring(5)
  }));

  return (
    <div className="flex flex-col gap-4 h-[calc(100vh-6rem)]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Gantt Chart</h1>
          <p className="text-slate-400 text-sm mt-1">Visualisasi jadwal proyek berdasarkan timeline.</p>
        </div>
        
        <div className="flex bg-slate-800 p-1 rounded-lg border border-slate-700">
          <button className="px-3 py-1.5 text-sm font-medium rounded-md bg-blue-600 text-white shadow-sm">
            Mingguan
          </button>
          <button className="px-3 py-1.5 text-sm font-medium rounded-md text-slate-400 hover:text-white">
            Bulanan
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0 relative -mx-2 sm:mx-0">
        <GanttChart workItems={seedWorkItems} weeks={formattedWeeks} />
      </div>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import ProgressInput from '@/components/tracker/ProgressInput';
import WeeklyComparison from '@/components/tracker/WeeklyComparison';
import DeviationTable from '@/components/tracker/DeviationTable';
import AuditLog from '@/components/tracker/AuditLog';
import SCurveChart from '@/components/dashboard/SCurveChart';
import { Activity, BarChart2, AlertTriangle, History } from 'lucide-react';
import { seedWorkItems, seedWeeks } from '../../../../../../seed/seedData';

export default function TrackerPage({ params }) {
  const [activeTab, setActiveTab] = useState('input');

  const TABS = [
    { id: 'input', label: 'Input Progress', icon: Activity },
    { id: 'compare', label: 'Kurva S & Perbandingan', icon: BarChart2 },
    { id: 'deviation', label: 'Analisis Deviasi', icon: AlertTriangle },
    { id: 'history', label: 'Riwayat', icon: History }
  ];

  const weeks = seedWeeks.map(w => ({ id: `W${w.minggu_ke}`, label: `W${w.minggu_ke}` }));
  const workItems = seedWorkItems;

  const plannedCumValues = [1.22, 2.63, 7.32, 15.62, 28.05, 38.54, 49.70, 71.09, 89.74, 95.98, 100.00];
  const actualCumValues = [1.22, 2.63, 7.32, 14.50, 26.80, 36.10, 48.00, null, null, null, null];

  const weeklyData = weeks.map((w, i) => ({
    week: w.label,
    planned: plannedCumValues[i] || 0,
    actual: actualCumValues[i],
    deviation: actualCumValues[i] != null ? parseFloat((actualCumValues[i] - plannedCumValues[i]).toFixed(2)) : 0
  }));

  const mockCategories = [
    { kode: 'A', nama: 'PEKERJAAN PERSIAPAN', totalBobot: 5.23, rencana: 5.23, aktual: 5.23, deviasi: 0 },
    { kode: 'B', nama: 'PEKERJAAN SIPIL & INTERIOR', totalBobot: 32.80, rencana: 15.50, aktual: 14.10, deviasi: -1.40 },
    { kode: 'C', nama: 'PEKERJAAN SANITAIR', totalBobot: 2.10, rencana: 0, aktual: 0, deviasi: 0 },
    { kode: 'D', nama: 'PEKERJAAN PINTU & JENDELA', totalBobot: 4.12, rencana: 0, aktual: 0, deviasi: 0 },
    { kode: 'E', nama: 'PEKERJAAN FURNITURE', totalBobot: 22.88, rencana: 0, aktual: 0, deviasi: 0 },
    { kode: 'F', nama: 'PEKERJAAN LAIN-LAIN (FAÇADE & KANOPY)', totalBobot: 2.58, rencana: 0, aktual: 0, deviasi: 0 },
    { kode: 'G', nama: 'PEKERJAAN M.E.P', totalBobot: 23.97, rencana: 6.12, aktual: 5.90, deviasi: -0.22 },
    { kode: 'VIII', nama: 'PEKERJAAN PLUMBING', totalBobot: 1.02, rencana: 0, aktual: 0, deviasi: 0 },
    { kode: 'IX', nama: 'PEKERJAAN PEMADAM KEBAKARAN', totalBobot: 0.29, rencana: 0, aktual: 0, deviasi: 0 },
    { kode: 'X', nama: 'PEKERJAAN GAS', totalBobot: 2.95, rencana: 0, aktual: 0, deviasi: 0 }
  ];

  const mockLogs = [
    { id: 1, user: 'Site Manager', item: 'Mobilisasi & Demobilisasi', oldValue: 0, newValue: 100, week: 'W1', timestamp: new Date().toISOString() },
    { id: 2, user: 'Site Manager', item: 'Keamanan proyek', oldValue: 0, newValue: 100, week: 'W1', timestamp: new Date(Date.now() - 86400000).toISOString() }
  ];

  return (
    <div className="flex flex-col gap-6 h-full">
      <div>
        <h1 className="text-2xl font-bold text-white">Progress Tracker</h1>
        <p className="text-slate-400 text-sm mt-1">Lacak dan update progress mingguan proyek Anda.</p>
      </div>

      <div className="flex gap-2 border-b border-slate-700 pb-px overflow-x-auto scrollbar-hide">
        {TABS.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                isActive ? 'border-blue-500 text-blue-400 bg-blue-500/5' : 'border-transparent text-slate-400 hover:text-slate-300 hover:border-slate-600'
              }`}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto">
        {activeTab === 'input' && (
          <ProgressInput workItems={workItems} weeks={weeks} />
        )}
        
        {activeTab === 'compare' && (
          <div className="flex flex-col gap-6">
            <SCurveChart 
              weekLabels={weeklyData.map(d => d.week)}
              plannedData={weeklyData.map(d => d.planned)}
              actualData={weeklyData.map(d => d.actual || 0)}
            />
            <WeeklyComparison weeklyData={weeklyData} />
          </div>
        )}

        {activeTab === 'deviation' && (
          <DeviationTable categories={mockCategories} />
        )}

        {activeTab === 'history' && (
          <AuditLog logs={mockLogs} />
        )}
      </div>
    </div>
  );
}

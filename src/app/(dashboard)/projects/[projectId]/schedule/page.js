'use client';

import React, { useState } from 'react';
import ScheduleTable from '@/components/schedule/ScheduleTable';
import { Search, Filter, Download } from 'lucide-react';
import { seedWorkItems } from '../../../../../../seed/seedData';
import { exportScheduleToExcel } from '@/lib/utils/exportExcel';

export default function SchedulePage({ params }) {
  const [search, setSearch] = useState('');
  const items = seedWorkItems;

  const filteredItems = items.filter(item => 
    !search || item.nama_pekerjaan.toLowerCase().includes(search.toLowerCase()) || item.kategori_nama.toLowerCase().includes(search.toLowerCase())
  );

  const handleExport = () => {
    exportScheduleToExcel(items, [], { nama_proyek: 'Obba Jjajang Prinsen' });
  };

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Schedule Table</h1>
          <p className="text-slate-400 text-sm mt-1">Detail rincian jadwal dan bobot pekerjaan proyek.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Cari pekerjaan..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 w-full sm:w-64"
            />
          </div>
          
          <button className="flex items-center gap-2 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors">
            <Filter size={16} />
            <span className="hidden sm:inline">Filter</span>
          </button>
          
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 border border-blue-500 rounded-lg text-sm font-medium text-white transition-colors"
          >
            <Download size={16} />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0 bg-[#1e293b] border border-slate-700 rounded-xl flex flex-col shadow-lg overflow-hidden">
        <ScheduleTable workItems={filteredItems} />
      </div>
    </div>
  );
}

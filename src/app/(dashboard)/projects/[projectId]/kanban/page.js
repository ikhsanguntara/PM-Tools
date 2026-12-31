'use client';

import React, { useState } from 'react';
import KanbanBoard from '@/components/kanban/KanbanBoard';
import KanbanFilters from '@/components/kanban/KanbanFilters';
import { PEOPLE } from '@/lib/utils/constants';
import { seedWorkItems } from '../../../../../../seed/seedData';

export default function KanbanPage({ params }) {
  const [filters, setFilters] = useState({ search: '', category: '', pic: '' });
  const items = seedWorkItems;

  const handleUpdateStatus = (id, newStatus) => {
    console.log(`Update item ${id} to ${newStatus}`);
  };

  const filteredItems = items.filter(item => {
    if (filters.search && !item.nama_pekerjaan.toLowerCase().includes(filters.search.toLowerCase())) return false;
    if (filters.category && item.kategori_kode !== filters.category) return false;
    if (filters.pic && item.pic !== filters.pic) return false;
    return true;
  });

  return (
    <div className="flex flex-col gap-6 h-full">
      <div>
        <h1 className="text-2xl font-bold text-white">Kanban Board</h1>
        <p className="text-slate-400 text-sm mt-1">Kelola dan pantau status pekerjaan secara interaktif.</p>
      </div>

      <KanbanFilters 
        filters={filters} 
        onFilterChange={setFilters} 
        categories={[{kode: 'A', nama: 'Persiapan'}, {kode: 'B', nama: 'Sipil'}, {kode: 'C', nama: 'Sanitair'}]}
        picsAvailable={PEOPLE}
      />

      <div className="flex-1 min-h-0">
        <KanbanBoard workItems={filteredItems} onUpdateStatus={handleUpdateStatus} projectId={params?.projectId} />
      </div>
    </div>
  );
}

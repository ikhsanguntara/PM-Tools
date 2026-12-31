'use client';

import React from 'react';
import { Search, Filter, X } from 'lucide-react';

export default function KanbanFilters({ filters, onFilterChange, categories = [], picsAvailable = [] }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
      <div className="relative flex-1 min-w-[200px]">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
        <input 
          type="text" 
          placeholder="Cari item pekerjaan..." 
          className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
          value={filters?.search || ''}
          onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <select 
          className="bg-slate-900 border border-slate-700 text-slate-300 text-sm rounded-lg px-3 py-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
          value={filters?.category || ''}
          onChange={(e) => onFilterChange({ ...filters, category: e.target.value })}
        >
          <option value="">Semua Kategori</option>
          {categories.map((c, i) => (
            <option key={i} value={c.kode}>{c.kode} - {c.nama}</option>
          ))}
        </select>

        <select 
          className="bg-slate-900 border border-slate-700 text-slate-300 text-sm rounded-lg px-3 py-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
          value={filters?.pic || ''}
          onChange={(e) => onFilterChange({ ...filters, pic: e.target.value })}
        >
          <option value="">Semua PIC</option>
          {picsAvailable.map((pic, i) => (
            <option key={i} value={pic}>{pic}</option>
          ))}
        </select>

        {(filters?.search || filters?.category || filters?.pic) && (
          <button 
            onClick={() => onFilterChange({ search: '', category: '', pic: '' })}
            className="flex items-center gap-1 px-3 py-2 text-sm text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors"
          >
            <X size={14} /> Clear
          </button>
        )}
      </div>
    </div>
  );
}

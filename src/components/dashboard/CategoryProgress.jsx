'use client';

import React from 'react';

const CATEGORY_COLORS = {
  'A': 'bg-blue-500',
  'B': 'bg-emerald-500',
  'C': 'bg-violet-500',
  'D': 'bg-amber-500',
  'E': 'bg-pink-500',
  'F': 'bg-cyan-500',
  'G': 'bg-rose-500',
  'VIII': 'bg-indigo-500',
  'IX': 'bg-teal-500',
  'X': 'bg-fuchsia-500',
  'default': 'bg-slate-500'
};

export default function CategoryProgress({ categories = [] }) {
  if (!categories || categories.length === 0) {
    return (
      <div className="p-8 text-center bg-slate-800 rounded-xl border border-slate-700">
        <p className="text-slate-400">Tidak ada kategori untuk ditampilkan</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {categories.map((cat, i) => {
        const colorClass = CATEGORY_COLORS[cat.kode] || CATEGORY_COLORS['default'];
        const progressClamped = Math.min(Math.max(cat.progressPersen || 0, 0), 100);
        
        return (
          <div key={i} className="p-4 bg-slate-800 rounded-xl border border-slate-700 hover:border-slate-600 transition-colors flex flex-col gap-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <span className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-md text-white font-bold text-sm ${colorClass}`}>
                  {cat.kode}
                </span>
                <h4 className="text-slate-200 font-medium truncate" title={cat.nama}>
                  {cat.nama}
                </h4>
              </div>
              <div className="flex-shrink-0 text-right">
                <div className="text-xs text-slate-400">Bobot</div>
                <div className="text-sm font-semibold text-white">{cat.totalBobot?.toFixed(2)}%</div>
              </div>
            </div>
            
            <div className="mt-1">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-slate-400">Progress</span>
                <span className="text-slate-200 font-medium">{progressClamped.toFixed(2)}%</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-700/50">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ${colorClass}`}
                  style={{ width: `${progressClamped}%` }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

'use client';

import React from 'react';
import { AlertTriangle, CheckCircle2, Clock } from 'lucide-react';

export default function OverdueAlerts({ items = [] }) {
  if (!items || items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 px-4 bg-slate-800/50 rounded-xl border border-slate-700 border-dashed">
        <CheckCircle2 size={40} className="text-green-500 mb-3 opacity-80" />
        <p className="text-slate-300 font-medium">Bagus!</p>
        <p className="text-slate-400 text-sm mt-1">Tidak ada item yang terlambat.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, index) => (
        <div 
          key={index} 
          className="p-3 bg-red-950/20 border border-red-900/50 rounded-lg flex items-start gap-3 hover:bg-red-950/30 transition-colors"
        >
          <div className="mt-0.5 text-red-500">
            <AlertTriangle size={18} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start gap-2">
              <h5 className="text-slate-200 text-sm font-medium line-clamp-2">{item.name}</h5>
              <span className="inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded bg-red-500/20 text-red-400 whitespace-nowrap">
                {item.category}
              </span>
            </div>
            <div className="flex items-center gap-4 mt-2 text-xs">
              <div className="flex items-center text-slate-400 gap-1">
                <Clock size={12} />
                <span>Target: W{item.expectedWeek}</span>
              </div>
              <div className="text-red-400 font-medium">
                Telat {item.delayWeeks} Minggu
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

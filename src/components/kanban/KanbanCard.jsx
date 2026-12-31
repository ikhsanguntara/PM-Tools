'use client';

import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Clock, User, AlertTriangle } from 'lucide-react';

const CATEGORY_COLORS = {
  'A': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  'B': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  'C': 'bg-violet-500/20 text-violet-400 border-violet-500/30',
  'default': 'bg-slate-500/20 text-slate-400 border-slate-500/30'
};

export default function KanbanCard({ item, isOverlay }) {
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: item.id,
    data: {
      type: 'Task',
      item,
      originalStatus: item.status
    },
  });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  if (isDragging && !isOverlay) {
    return (
      <div 
        ref={setNodeRef} 
        style={style} 
        className="h-32 border-2 border-dashed border-blue-500/50 bg-blue-500/10 rounded-xl opacity-50" 
      />
    );
  }

  const catColor = CATEGORY_COLORS[item.kategori_kode] || CATEGORY_COLORS['default'];
  
  // Fake overdue check
  const isOverdue = item.isOverdue; 
  const isAtRisk = item.isAtRisk;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative group bg-[#0f172a] p-4 rounded-xl border border-slate-700 shadow-sm hover:border-slate-500 hover:shadow-md transition-all cursor-pointer ${isOverlay ? 'scale-105 shadow-xl rotate-1 cursor-grabbing' : ''}`}
    >
      {/* Drag Handle */}
      <div 
        {...attributes} 
        {...listeners}
        className="absolute right-2 top-3 p-1.5 text-slate-500 hover:text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing"
      >
        <GripVertical size={16} />
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-start gap-2 pr-6">
          <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${catColor}`}>
            {item.kategori_kode}
          </span>
          {(isOverdue || isAtRisk) && (
            <span className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold ${isOverdue ? 'bg-red-500/20 text-red-400 border-red-500/30' : 'bg-amber-500/20 text-amber-400 border-amber-500/30'} border`}>
              <AlertTriangle size={10} />
              {isOverdue ? 'Overdue' : 'Risk'}
            </span>
          )}
        </div>

        <h4 className="text-sm font-medium text-slate-200 leading-tight">
          {item.nama_pekerjaan}
        </h4>

        <div className="flex items-center justify-between text-xs mt-1">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center text-slate-400 gap-1.5">
              <Clock size={12} />
              <span>Target: W{item.targetWeek || 'N/A'}</span>
            </div>
            <div className="flex items-center text-slate-400 gap-1.5">
              <User size={12} />
              <span>{item.pic || 'Unassigned'}</span>
            </div>
          </div>
          <div className="text-right">
            <span className="block text-slate-500 text-[10px] uppercase font-semibold">Bobot</span>
            <span className="text-white font-bold">{item.bobot}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, User, Calendar, Building2, ChevronRight } from 'lucide-react';

export default function ProjectCard({ project, progress = 0 }) {
  if (!project) return null;

  const statusColorMap = {
    'On Track': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    'At Risk': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    'Delayed': 'bg-red-500/20 text-red-400 border-red-500/30',
    'Completed': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    'Planning': 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  };

  const statusColor = statusColorMap[project.status] || statusColorMap['Planning'];
  const progressClamped = Math.min(Math.max(progress, 0), 100);

  return (
    <Link href={`/projects/${project.id}/schedule`} className="block">
      <div className="flex flex-col h-full bg-slate-800 rounded-xl border border-slate-700 overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/10 hover:border-blue-500/50 transition-all duration-300 group cursor-pointer group">
        
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex justify-between items-start mb-4 gap-4">
            <h3 className="text-lg font-bold text-white line-clamp-2 group-hover:text-blue-400 transition-colors">
              {project.nama_proyek}
            </h3>
            <span className={`text-xs px-2.5 py-1 rounded-full border whitespace-nowrap font-medium ${statusColor}`}>
              {project.status || 'Planning'}
            </span>
          </div>

          <div className="space-y-2.5 flex-1 mb-6">
            <div className="flex items-center text-sm text-slate-400 gap-2">
              <MapPin size={16} className="text-slate-500 shrink-0" />
              <span className="truncate">{project.lokasi || '-'}</span>
            </div>
            <div className="flex items-center text-sm text-slate-400 gap-2">
              <User size={16} className="text-slate-500 shrink-0" />
              <span className="truncate">{project.klien || '-'}</span>
            </div>
            <div className="flex items-center text-sm text-slate-400 gap-2">
              <Building2 size={16} className="text-slate-500 shrink-0" />
              <span className="truncate">{project.kontraktor || '-'}</span>
            </div>
            <div className="flex items-center text-sm text-slate-400 gap-2">
              <Calendar size={16} className="text-slate-500 shrink-0" />
              <span className="truncate">{project.periode || '-'}</span>
            </div>
          </div>

          <div className="mt-auto">
            <div className="flex justify-between text-sm mb-1.5">
              <span className="text-slate-400 font-medium">Progress</span>
              <span className="text-white font-bold">{progressClamped.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-slate-900 rounded-full h-2.5 border border-slate-700 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${progressClamped}%` }}
              />
            </div>
          </div>
        </div>
        
        <div className="px-5 py-3 bg-slate-900/50 border-t border-slate-700 flex items-center justify-between text-sm text-slate-400 group-hover:bg-slate-800/80 transition-colors">
          <span>Lihat Detail</span>
          <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform text-blue-400" />
        </div>

      </div>
    </Link>
  );
}

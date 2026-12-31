'use client';

import React from 'react';
import { User } from 'lucide-react';

export default function AuditLog({ logs = [] }) {
  if (!logs || logs.length === 0) {
    return (
      <div className="p-8 text-center bg-slate-800 rounded-xl border border-slate-700">
        <p className="text-slate-400">Belum ada riwayat perubahan progress</p>
      </div>
    );
  }

  return (
    <div className="bg-[#1e293b] rounded-xl border border-slate-700 p-4">
      <h3 className="font-semibold text-white mb-6">Riwayat Pembaruan Progress</h3>
      
      <div className="relative border-l-2 border-slate-700 ml-3 space-y-6">
        {logs.map((log, index) => (
          <div key={index} className="relative pl-6">
            <div className="absolute -left-[17px] top-1 bg-slate-800 p-1.5 rounded-full border border-slate-600">
              <User size={14} className="text-blue-400" />
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <span className="font-medium text-white">{log.user}</span>
                <span>memperbarui</span>
                <span className="font-medium text-blue-400">{log.item}</span>
              </div>
              <div className="text-sm">
                <span className="text-slate-400">Progress: </span>
                <span className="line-through text-slate-500 mr-2">{log.oldValue}%</span>
                <span className="font-bold text-green-400">{log.newValue}%</span>
                <span className="text-slate-500 ml-2">({log.week})</span>
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {new Date(log.timestamp).toLocaleString('id-ID', {
                  dateStyle: 'medium',
                  timeStyle: 'short'
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

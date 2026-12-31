'use client';

import React from 'react';

export default function DeviationTable({ categories = [] }) {
  return (
    <div className="bg-[#1e293b] rounded-xl border border-slate-700 overflow-hidden">
      <div className="p-4 border-b border-slate-700 bg-slate-800">
        <h3 className="font-semibold text-white">Analisis Deviasi Per Kategori</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase">
            <tr>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3 text-right">Bobot Total (%)</th>
              <th className="px-4 py-3 text-right">Rencana s/d Saat Ini (%)</th>
              <th className="px-4 py-3 text-right">Aktual s/d Saat Ini (%)</th>
              <th className="px-4 py-3 text-right">Deviasi Kategori (%)</th>
              <th className="px-4 py-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/50 text-slate-300">
            {categories.map((cat, i) => {
              const deviasi = (cat.aktual - cat.rencana) || 0;
              const isPositive = deviasi >= 0;
              
              return (
                <tr key={i} className="hover:bg-slate-800/50">
                  <td className="px-4 py-3">
                    <div className="flex flex-col">
                      <span className="font-bold text-white">{cat.kode}</span>
                      <span className="text-xs text-slate-400">{cat.nama}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right font-medium">{cat.bobot?.toFixed(2)}</td>
                  <td className="px-4 py-3 text-right text-blue-400">{cat.rencana?.toFixed(2)}</td>
                  <td className="px-4 py-3 text-right text-orange-400">{cat.aktual?.toFixed(2)}</td>
                  <td className={`px-4 py-3 text-right font-bold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                    {deviasi > 0 ? '+' : ''}{deviasi.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {deviasi < -1 ? (
                      <span className="px-2 py-1 bg-red-500/20 text-red-400 rounded text-xs border border-red-500/30">Kritis</span>
                    ) : deviasi < 0 ? (
                      <span className="px-2 py-1 bg-amber-500/20 text-amber-400 rounded text-xs border border-amber-500/30">Perhatian</span>
                    ) : (
                      <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs border border-green-500/30">Aman</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

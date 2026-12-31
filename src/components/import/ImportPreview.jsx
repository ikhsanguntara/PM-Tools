'use client';

import React from 'react';
import { AlertCircle } from 'lucide-react';

export default function ImportPreview({ parsedData, onEdit, validationErrors = [] }) {
  if (!parsedData || !parsedData.workItems) return null;

  const { workItems } = parsedData;

  // Render a simple list to preview parsed items
  return (
    <div className="w-full bg-[#1e293b] rounded-xl border border-slate-700 overflow-hidden flex flex-col h-[500px]">
      <div className="p-4 border-b border-slate-700 bg-slate-800 flex justify-between items-center">
        <div>
          <h3 className="font-semibold text-white">Preview Data</h3>
          <p className="text-xs text-slate-400">Menampilkan {workItems.length} item pekerjaan terdeteksi</p>
        </div>
        {validationErrors.length > 0 && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-500/20 text-amber-400 text-sm rounded-lg border border-amber-500/30 font-medium">
            <AlertCircle size={16} />
            <span>{validationErrors.length} Peringatan</span>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="text-xs uppercase bg-slate-900/50 text-slate-400 sticky top-0 z-10 shadow-sm">
            <tr>
              <th className="px-4 py-3 min-w-[200px]">Item Pekerjaan</th>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3 text-right">Volume</th>
              <th className="px-4 py-3">Unit</th>
              <th className="px-4 py-3 text-right">Bobot (%)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {workItems.map((item, idx) => {
              const hasError = validationErrors.some(e => e.itemId === item.id);
              return (
                <tr key={idx} className={`hover:bg-slate-700/30 ${hasError ? 'bg-amber-900/10' : ''}`}>
                  <td className="px-4 py-2">
                    <div className="font-medium text-slate-200">{item.nama_pekerjaan}</div>
                    {item.subkategori_nama && (
                      <div className="text-xs text-slate-500">{item.subkategori_nama}</div>
                    )}
                  </td>
                  <td className="px-4 py-2">
                    <span className="inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-slate-700 border border-slate-600">
                      {item.kategori_kode}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-right">{item.volume || '-'}</td>
                  <td className="px-4 py-2">{item.unit || '-'}</td>
                  <td className={`px-4 py-2 text-right font-medium ${hasError ? 'text-amber-400' : 'text-blue-400'}`}>
                    {item.bobot?.toFixed(2) || '0.00'}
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

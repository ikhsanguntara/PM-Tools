'use client';

import React, { useState } from 'react';
import { Save, AlertCircle } from 'lucide-react';

export default function ProgressInput({ workItems = [], weeks = [], onUpdateProgress }) {
  const [editing, setEditing] = useState({});

  const handleInputChange = (itemId, weekId, value) => {
    // Only allow valid numbers
    if (value !== '' && isNaN(Number(value))) return;
    
    setEditing(prev => ({
      ...prev,
      [`${itemId}-${weekId}`]: value
    }));
  };

  const handleBlur = (itemId, weekId, bobot) => {
    const val = editing[`${itemId}-${weekId}`];
    if (val !== undefined && onUpdateProgress) {
      // Clamping value between 0 and bobot
      let numVal = Number(val);
      if (numVal < 0) numVal = 0;
      if (numVal > bobot) numVal = bobot;
      
      onUpdateProgress(itemId, weekId, numVal);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center bg-slate-800 p-4 rounded-xl border border-slate-700">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/20 text-blue-400 rounded-lg">
            <AlertCircle size={20} />
          </div>
          <div>
            <h3 className="text-white font-medium">Input Progress Aktual</h3>
            <p className="text-slate-400 text-sm">Masukkan bobot persentase aktual per minggu. Maksimal nilai sama dengan bobot total item.</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
          <Save size={16} />
          Simpan Perubahan
        </button>
      </div>

      <div className="w-full bg-[#1e293b] rounded-xl border border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-800 text-slate-400 border-b border-slate-700 text-xs uppercase font-medium">
              <tr>
                <th className="px-4 py-3 sticky left-0 z-10 bg-slate-800 min-w-[250px]">Item Pekerjaan</th>
                <th className="px-4 py-3 text-right sticky left-[250px] z-10 bg-slate-800">Bobot</th>
                {weeks.map((w, i) => (
                  <th key={w.id} className="px-4 py-3 text-center min-w-[80px] border-l border-slate-700/50">
                    {w.label}
                  </th>
                ))}
                <th className="px-4 py-3 text-right bg-slate-800/80 border-l border-slate-700">Total Aktual</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50 text-slate-300">
              {workItems.map((item, idx) => {
                const itemBobot = Number(item.bobot !== undefined ? item.bobot : (item.bobot_pekerjaan || 0));
                const totalAktual = weeks.reduce((sum, w) => {
                  const val = item.progress?.[w.id]?.persen || (item.weeklySchedule?.[w.id]?.actual || 0);
                  return sum + val;
                }, 0);
                
                const isComplete = itemBobot > 0 && totalAktual >= itemBobot;

                return (
                  <tr key={item.id || idx} className={`hover:bg-slate-700/30 ${isComplete ? 'bg-green-950/10' : ''}`}>
                    <td className="px-4 py-3 sticky left-0 z-10 bg-[#1e293b] truncate max-w-[250px]" title={item.nama_pekerjaan}>
                      <span className="text-xs font-bold text-slate-500 mr-2">{item.kategori_kode}</span>
                      {item.nama_pekerjaan}
                    </td>
                    <td className="px-4 py-3 text-right sticky left-[250px] z-10 bg-[#1e293b] font-medium text-white">
                      {itemBobot.toFixed(2)}
                    </td>
                    
                    {weeks.map((w) => {
                      const key = `${item.id || idx}-${w.id}`;
                      const plannedVal = item.schedule?.[w.id] || item.weeklySchedule?.[w.id]?.planned || 0;
                      const actualVal = item.progress?.[w.id]?.persen || item.weeklySchedule?.[w.id]?.actual || 0;
                      const displayVal = editing[key] !== undefined ? editing[key] : (actualVal > 0 ? actualVal : '');
                      
                      const hasPlan = plannedVal > 0;
                      
                      return (
                        <td key={w.id} className={`px-2 py-2 border-l border-slate-700/50 ${hasPlan ? 'bg-blue-900/10' : ''}`}>
                          <input 
                            type="text"
                            className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-center text-sm text-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
                            value={displayVal}
                            placeholder={hasPlan ? '0' : '-'}
                            onChange={(e) => handleInputChange(item.id || idx, w.id, e.target.value)}
                            onBlur={() => handleBlur(item.id || idx, w.id, itemBobot)}
                            disabled={isComplete && editing[key] === undefined}
                          />
                        </td>
                      );
                    })}
                    
                    <td className={`px-4 py-3 text-right border-l border-slate-700 font-bold ${isComplete ? 'text-green-400' : 'text-orange-400'}`}>
                      {totalAktual.toFixed(2)}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

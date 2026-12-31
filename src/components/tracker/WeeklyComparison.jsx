'use client';

import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

export default function WeeklyComparison({ weeklyData = [] }) {
  let cumPlan = 0;
  let cumAct = 0;

  return (
    <div className="bg-[#1e293b] rounded-xl border border-slate-700 overflow-hidden">
      <div className="p-4 border-b border-slate-700 bg-slate-800">
        <h3 className="font-semibold text-white">Perbandingan Rencana vs Aktual</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase">
            <tr>
              <th className="px-4 py-3">Minggu</th>
              <th className="px-4 py-3 text-right">Rencana Kum. (%)</th>
              <th className="px-4 py-3 text-right">Aktual Kum. (%)</th>
              <th className="px-4 py-3 text-right">Deviasi (%)</th>
              <th className="px-4 py-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/50 text-slate-300">
            {weeklyData.map((data, i) => {
              cumPlan = data.planned || 0;
              cumAct = data.actual || 0;
              const deviation = cumAct - cumPlan;
              const isPositive = deviation >= 0;
              const isZero = Math.abs(deviation) < 0.01;

              return (
                <tr key={i} className="hover:bg-slate-800/50">
                  <td className="px-4 py-3 font-medium text-slate-200">{data.week}</td>
                  <td className="px-4 py-3 text-right text-blue-400">{cumPlan.toFixed(2)}</td>
                  <td className="px-4 py-3 text-right text-orange-400">{cumAct.toFixed(2)}</td>
                  <td className={`px-4 py-3 text-right font-bold ${isZero ? 'text-slate-400' : isPositive ? 'text-green-400' : 'text-red-400'}`}>
                    {deviation > 0 ? '+' : ''}{deviation.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {isZero ? (
                      <span className="inline-flex items-center gap-1 text-slate-400 bg-slate-400/10 px-2 py-1 rounded text-xs">
                        <Minus size={14} /> On Track
                      </span>
                    ) : isPositive ? (
                      <span className="inline-flex items-center gap-1 text-green-400 bg-green-400/10 px-2 py-1 rounded text-xs">
                        <ArrowUpRight size={14} /> Ahead
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-red-400 bg-red-400/10 px-2 py-1 rounded text-xs">
                        <ArrowDownRight size={14} /> Behind
                      </span>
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

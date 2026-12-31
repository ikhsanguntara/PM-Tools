'use client';

import React from 'react';
import {
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

export default function SCurveChart({ plannedData = [], actualData = [], weekLabels = [] }) {
  if (!weekLabels.length) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl bg-slate-800 border border-slate-700">
        <p className="text-slate-400">Data tidak tersedia</p>
      </div>
    );
  }

  // Format data for Recharts
  // We use an area array [min, max] to fill between the two lines
  const data = weekLabels.map((label, i) => {
    const p = plannedData[i] || 0;
    const a = actualData[i] || 0;
    return {
      week: label,
      rencana: p,
      aktual: a,
      // For filling the gap between planned and actual
      range: [Math.min(p, a), Math.max(p, a)],
      isBehind: a < p
    };
  });

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const rencana = payload.find(p => p.dataKey === 'rencana')?.value || 0;
      const aktual = payload.find(p => p.dataKey === 'aktual')?.value || 0;
      const deviasi = (aktual - rencana).toFixed(2);
      const isPositive = aktual >= rencana;

      return (
        <div className="bg-slate-800 border border-slate-600 p-3 rounded-lg shadow-lg">
          <p className="text-white font-semibold mb-2">{label}</p>
          <div className="flex flex-col gap-1 text-sm">
            <p className="text-blue-400">Rencana: {rencana.toFixed(2)}%</p>
            <p className="text-orange-400">Aktual: {aktual.toFixed(2)}%</p>
            <p className={isPositive ? 'text-green-400' : 'text-red-400'}>
              Deviasi: {isPositive ? '+' : ''}{deviasi}%
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-96 p-4 bg-[#0a0f1e] rounded-xl border border-slate-700 shadow-sm relative">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis 
            dataKey="week" 
            stroke="#94a3b8" 
            tick={{ fill: '#94a3b8', fontSize: 12 }} 
            tickLine={false} 
            axisLine={{ stroke: '#334155' }} 
          />
          <YAxis 
            stroke="#94a3b8" 
            tick={{ fill: '#94a3b8', fontSize: 12 }} 
            tickLine={false} 
            axisLine={false} 
            domain={[0, 100]} 
            tickFormatter={(value) => `${value}%`} 
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          
          {/* Deviation Area */}
          <Area 
            type="monotone" 
            dataKey="range" 
            stroke="none" 
            fill="#3b82f6" 
            fillOpacity={0.1} 
            legendType="none" 
            tooltipType="none" 
          />
          
          <Line 
            type="monotone" 
            dataKey="rencana" 
            name="Rencana Kumulatif" 
            stroke="#3b82f6" 
            strokeWidth={3} 
            dot={{ r: 4, fill: '#0a0f1e', stroke: '#3b82f6', strokeWidth: 2 }} 
            activeDot={{ r: 6, fill: '#3b82f6' }} 
            animationDuration={1500} 
          />
          
          <Line 
            type="monotone" 
            dataKey="aktual" 
            name="Aktual Kumulatif" 
            stroke="#f97316" 
            strokeWidth={3} 
            dot={{ r: 4, fill: '#0a0f1e', stroke: '#f97316', strokeWidth: 2 }} 
            activeDot={{ r: 6, fill: '#f97316' }} 
            animationDuration={1500} 
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

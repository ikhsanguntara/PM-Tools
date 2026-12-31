'use client';

import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function OverviewStats({ stats = [] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        const isUp = stat.trend === 'up';
        const isDown = stat.trend === 'down';
        const isNeutral = stat.trend === 'neutral';

        return (
          <div 
            key={index} 
            className="p-5 rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 flex flex-col gap-3 transition-transform hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-900/20"
          >
            <div className="flex items-center justify-between">
              <div className="p-2 bg-slate-700/50 rounded-lg text-blue-400">
                {Icon && <Icon size={20} />}
              </div>
              
              {stat.trend && (
                <div className={`flex items-center text-xs font-medium px-2 py-1 rounded-full ${
                  isUp ? 'bg-green-500/10 text-green-400' : 
                  isDown ? 'bg-red-500/10 text-red-400' : 
                  'bg-slate-500/10 text-slate-400'
                }`}>
                  {isUp && <TrendingUp size={14} className="mr-1" />}
                  {isDown && <TrendingDown size={14} className="mr-1" />}
                  {isNeutral && <Minus size={14} className="mr-1" />}
                  {stat.trendValue}
                </div>
              )}
            </div>
            
            <div>
              <h3 className="text-slate-400 text-sm font-medium mb-1">{stat.label}</h3>
              <p className="text-2xl font-bold text-white tracking-tight">{stat.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

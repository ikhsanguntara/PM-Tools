'use client';

import React, { useState, useRef } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';

export default function GanttChart({ workItems = [], weeks = [] }) {
  const [expanded, setExpanded] = useState({});
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  // Sync scroll between left and right panels vertically
  const handleScrollLeft = (e) => {
    if (rightRef.current) rightRef.current.scrollTop = e.target.scrollTop;
  };
  
  const handleScrollRight = (e) => {
    if (leftRef.current) leftRef.current.scrollTop = e.target.scrollTop;
  };

  const toggleExpand = (id) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Grouping logic (simplified)
  const rows = [];
  let rowIdx = 0;
  
  // Create a flattened list of rows based on expansion state
  const categories = [...new Set(workItems.map(item => item.kategori_kode))];
  
  categories.forEach(catKode => {
    const catItems = workItems.filter(i => i.kategori_kode === catKode);
    const catId = `cat-${catKode}`;
    const isCatExpanded = expanded[catId] !== false; // Default expanded
    
    rows.push({
      id: catId,
      type: 'category',
      label: `${catKode} - ${catItems[0]?.kategori_nama || 'Kategori'}`,
      isExpanded: isCatExpanded,
      yIndex: rowIdx++
    });
    
    if (isCatExpanded) {
      const subs = [...new Set(catItems.map(i => i.subkategori_nama || '_default'))];
      
      subs.forEach(subName => {
        const isDefault = subName === '_default';
        const subId = `sub-${catKode}-${subName}`;
        const subItems = catItems.filter(i => (i.subkategori_nama || '_default') === subName);
        const isSubExpanded = expanded[subId] !== false;
        
        if (!isDefault) {
          rows.push({
            id: subId,
            type: 'sub',
            label: subName,
            isExpanded: isSubExpanded,
            yIndex: rowIdx++
          });
        }
        
        if (isSubExpanded || isDefault) {
          subItems.forEach(item => {
            rows.push({
              id: item.id,
              type: 'item',
              label: item.nama_pekerjaan,
              itemData: item,
              yIndex: rowIdx++
            });
          });
        }
      });
    }
  });

  const ROW_HEIGHT = 40;
  const HEADER_HEIGHT = 90;
  const LEFT_WIDTH = 350;
  const WEEK_WIDTH = 60;
  
  const totalHeight = Math.max(rows.length * ROW_HEIGHT, 400); // min height
  const timelineWidth = Math.max(weeks.length * WEEK_WIDTH, 800);
  
  // Render bars for an item
  const renderBars = (row) => {
    if (row.type !== 'item') return null;
    const sched = row.itemData.schedule || row.itemData.weeklySchedule || {};
    
    return weeks.map((week, wIdx) => {
      const weekKey = week.label || week.id || `W${wIdx + 1}`;
      const planned = sched[weekKey] || (sched[week.id]?.planned) || 0;
      const actual = row.itemData.progress?.[weekKey]?.persen || (sched[week.id]?.actual) || 0;
      
      if (!planned && !actual) return null;
      
      const x = wIdx * WEEK_WIDTH;
      const y = row.yIndex * ROW_HEIGHT;
      
      return (
        <g key={`${row.id}-w${wIdx}`}>
          {/* Planned bar (Blue) */}
          {planned > 0 && (
            <rect 
              x={x + 4} y={y + 8} width={WEEK_WIDTH - 8} height={12} 
              fill="#3b82f6" fillOpacity={0.6} rx={3}
            />
          )}
          {/* Actual bar (Orange) */}
          {actual > 0 && (
            <rect 
              x={x + 4} y={y + 22} width={WEEK_WIDTH - 8} height={10} 
              fill="#f97316" fillOpacity={0.8} rx={3}
            />
          )}
        </g>
      );
    });
  };

  return (
    <div className="flex h-full w-full bg-[#1e293b] border border-slate-700 rounded-xl overflow-hidden shadow-lg">
      
      {/* LEFT PANEL */}
      <div className="w-[350px] flex-shrink-0 flex flex-col border-r border-slate-700 z-10 bg-[#1e293b] relative shadow-[4px_0_15px_-3px_rgba(0,0,0,0.3)]">
        <div className="h-[90px] bg-slate-800 border-b border-slate-700 flex items-end p-4">
          <span className="font-semibold text-slate-300 text-sm uppercase">Daftar Pekerjaan</span>
        </div>
        
        <div 
          ref={leftRef}
          onScroll={handleScrollLeft}
          className="flex-1 overflow-y-auto overflow-x-hidden relative scrollbar-hide"
        >
          <div style={{ height: totalHeight }} className="relative w-full">
            {rows.map((row) => {
              const y = row.yIndex * ROW_HEIGHT;
              const isCat = row.type === 'category';
              const isSub = row.type === 'sub';
              
              return (
                <div 
                  key={row.id}
                  className={`absolute w-full h-[40px] flex items-center px-4 border-b border-slate-700/50 ${isCat ? 'bg-slate-800/80 font-bold text-white' : isSub ? 'bg-slate-800/30 text-blue-100 pl-8 font-medium' : 'text-slate-300 pl-14 hover:bg-slate-700/30'} cursor-pointer truncate`}
                  style={{ top: y }}
                  onClick={() => (isCat || isSub) ? toggleExpand(row.id) : null}
                >
                  <div className="flex items-center gap-2 truncate">
                    {(isCat || isSub) && (
                      row.isExpanded ? <ChevronDown size={14} className="text-blue-400 shrink-0" /> : <ChevronRight size={14} className="text-slate-500 shrink-0" />
                    )}
                    <span className="truncate text-sm">{row.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL (Timeline) */}
      <div className="flex-1 flex flex-col relative overflow-hidden bg-[#0f172a]">
        
        {/* Header container for sync horizontal scroll */}
        <div className="overflow-x-auto overflow-y-hidden h-[90px] bg-slate-800 border-b border-slate-700 scrollbar-hide" 
             onScroll={(e) => {
               if(rightRef.current) {
                 const currentScroll = rightRef.current.querySelector('.scroll-content');
                 if(currentScroll) currentScroll.style.transform = `translateX(-${e.target.scrollLeft}px)`;
               }
             }}>
          <div style={{ width: timelineWidth, height: HEADER_HEIGHT }} className="relative">
            {/* Timeline Header SVG */}
            <svg width={timelineWidth} height={HEADER_HEIGHT}>
              {/* Header Grid & Text */}
              {weeks.map((week, i) => {
                const x = i * WEEK_WIDTH;
                return (
                  <g key={`head-${i}`}>
                    {/* Vertical separator */}
                    <line x1={x} y1={0} x2={x} y2={HEADER_HEIGHT} stroke="#334155" strokeWidth={1} />
                    {/* Month (simulated grouping based on span if data allowed, here just text per week) */}
                    <text x={x + WEEK_WIDTH/2} y={25} textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="bold">
                      {week.month || ''}
                    </text>
                    {/* Week Label */}
                    <text x={x + WEEK_WIDTH/2} y={50} textAnchor="middle" fill="#f1f5f9" fontSize="12" fontWeight="bold">
                      {week.label || `W${i+1}`}
                    </text>
                    {/* Date Range */}
                    <text x={x + WEEK_WIDTH/2} y={70} textAnchor="middle" fill="#64748b" fontSize="10">
                      {week.dates || ''}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Content container */}
        <div 
          ref={rightRef}
          onScroll={handleScrollRight}
          className="flex-1 overflow-auto relative"
        >
          <div className="scroll-content" style={{ width: timelineWidth, height: totalHeight }}>
            <svg width={timelineWidth} height={totalHeight} className="absolute top-0 left-0">
              {/* Horizontal Grid */}
              {rows.map((row) => (
                <line 
                  key={`h-${row.id}`}
                  x1={0} y1={(row.yIndex + 1) * ROW_HEIGHT} 
                  x2={timelineWidth} y2={(row.yIndex + 1) * ROW_HEIGHT} 
                  stroke="#334155" strokeWidth={1} strokeOpacity={0.5}
                />
              ))}
              
              {/* Vertical Grid */}
              {weeks.map((week, i) => (
                <line 
                  key={`v-${i}`}
                  x1={i * WEEK_WIDTH} y1={0} 
                  x2={i * WEEK_WIDTH} y2={totalHeight} 
                  stroke="#334155" strokeWidth={1} strokeOpacity={0.3} strokeDasharray="4 4"
                />
              ))}

              {/* Bars */}
              {rows.map(row => renderBars(row))}

              {/* Today Line (example position at W3) */}
              <line 
                x1={2.5 * WEEK_WIDTH} y1={0} 
                x2={2.5 * WEEK_WIDTH} y2={totalHeight} 
                stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5"
              />
              
            </svg>
          </div>
        </div>

      </div>
    </div>
  );
}

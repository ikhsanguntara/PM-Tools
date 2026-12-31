'use client';

import React, { useMemo } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import KanbanCard from './KanbanCard';

export default function KanbanColumn({ id, title, items, color }) {
  const itemIds = useMemo(() => items.map((item) => item.id), [items]);

  const { setNodeRef, isOver } = useDroppable({
    id,
    data: {
      type: 'Column',
    },
  });

  return (
    <div className="flex flex-col flex-shrink-0 w-80 max-w-sm bg-slate-800/80 rounded-xl border border-slate-700/50 shadow-sm max-h-[calc(100vh-14rem)]">
      {/* Column Header */}
      <div className="p-4 border-b border-slate-700/50 flex items-center justify-between sticky top-0 bg-slate-800/80 rounded-t-xl z-10 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${color}`} />
          <h3 className="font-semibold text-white">{title}</h3>
        </div>
        <div className="flex items-center justify-center w-6 h-6 rounded-md bg-slate-700/50 text-xs font-medium text-slate-300">
          {items.length}
        </div>
      </div>

      {/* Column Content */}
      <div 
        ref={setNodeRef} 
        className={`flex-1 overflow-y-auto p-3 flex flex-col gap-3 min-h-[150px] custom-scrollbar transition-colors ${isOver ? 'bg-slate-700/20' : ''}`}
      >
        <SortableContext items={itemIds} strategy={verticalListSortingStrategy}>
          {items.map((item) => (
            <KanbanCard key={item.id} item={item} />
          ))}
        </SortableContext>
        
        {items.length === 0 && (
          <div className="flex items-center justify-center h-20 border-2 border-dashed border-slate-700/50 rounded-lg text-slate-500 text-sm">
            Drop items here
          </div>
        )}
      </div>
    </div>
  );
}

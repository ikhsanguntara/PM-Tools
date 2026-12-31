'use client';

import React, { useState } from 'react';
import { 
  DndContext, 
  DragOverlay, 
  closestCorners, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors 
} from '@dnd-kit/core';
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import KanbanColumn from './KanbanColumn';
import KanbanCard from './KanbanCard';

import { KANBAN_COLUMNS } from '@/lib/utils/constants';

const COLUMNS = [
  { id: 'Backlog', title: 'Backlog', color: 'bg-slate-600' },
  { id: 'To-Do', title: 'To-Do', color: 'bg-slate-500' },
  { id: 'In Progress', title: 'In Progress', color: 'bg-blue-500' },
  { id: 'Review', title: 'Review', color: 'bg-purple-500' },
  { id: 'Done', title: 'Done', color: 'bg-green-500' }
];

export default function KanbanBoard({ workItems = [], onUpdateStatus }) {
  // Map items to state for internal tracking before pushing to DB
  const [items, setItems] = useState(workItems);
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragOver = (event) => {
    const { active, over } = event;
    if (!over) return;
    
    const activeId = active.id;
    const overId = over.id;
    if (activeId === overId) return;

    const isActiveTask = active.data.current?.type === 'Task';
    const isOverTask = over.data.current?.type === 'Task';
    const isOverColumn = over.data.current?.type === 'Column';

    if (!isActiveTask) return;

    setItems((items) => {
      const activeIndex = items.findIndex((t) => t.id === activeId);
      const activeTask = items[activeIndex];

      // Dropping a task over another task
      if (isOverTask) {
        const overIndex = items.findIndex((t) => t.id === overId);
        const overTask = items[overIndex];
        
        if (activeTask.status !== overTask.status) {
          activeTask.status = overTask.status;
          return arrayMove(items, activeIndex, overIndex);
        }
        return arrayMove(items, activeIndex, overIndex);
      }

      // Dropping a task over a column
      if (isOverColumn) {
        if (activeTask.status !== overId) {
          activeTask.status = overId;
          return arrayMove(items, activeIndex, activeIndex);
        }
      }
      return items;
    });
  };

  const handleDragEnd = (event) => {
    setActiveId(null);
    const { active, over } = event;
    if (!over) return;

    const activeTask = items.find(t => t.id === active.id);
    if (activeTask && activeTask.status !== event.active.data.current.originalStatus) {
      if (onUpdateStatus) {
        onUpdateStatus(activeTask.id, activeTask.status);
      }
    }
  };

  const activeTask = activeId ? items.find((t) => t.id === activeId) : null;

  return (
    <div className="flex h-full w-full gap-4 overflow-x-auto pb-4 custom-scrollbar">
      <DndContext 
        sensors={sensors} 
        collisionDetection={closestCorners} 
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        {COLUMNS.map(col => {
          const colItems = items.filter(item => {
            const stat = item.status || 'To-Do';
            if (col.id === 'To-Do' && (stat === 'Belum Mulai' || stat === 'To-Do' || stat === 'To Do')) return true;
            if (col.id === 'In Progress' && (stat === 'On Progress' || stat === 'In Progress' || stat === 'Started')) return true;
            if (col.id === 'Done' && (stat === 'Selesai' || stat === 'Done' || stat === 'Completed')) return true;
            if (col.id === 'Review' && (stat === 'Review' || stat === 'To Review')) return true;
            if (col.id === 'Backlog' && (stat === 'Backlog' || stat === 'Hold' || stat === 'Canceled')) return true;
            return stat === col.id;
          });

          return (
            <KanbanColumn 
              key={col.id}
              id={col.id}
              title={col.title}
              color={col.color}
              items={colItems}
            />
          );
        })}

        <DragOverlay>
          {activeTask ? <KanbanCard item={activeTask} isOverlay /> : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}

import React from 'react';
import { useDraggable } from '@dnd-kit/core';

export default function TaskCard({ task }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ 
    id: task.id 
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`
  } : undefined;

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={style}
      className={[
        "cursor-grab rounded-lg border bg-white p-3 text-sm text-slate-800",
        "border-slate-200 shadow-sm hover:shadow",
        isDragging ? "bg-sky-50" : "",
      ].join(" ")}
    >
      {task.text}
    </div>
  );
}
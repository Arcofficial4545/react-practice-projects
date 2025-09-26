import React from 'react';
import { useDroppable } from '@dnd-kit/core';

export default function TrashArea() {
  const { setNodeRef, isOver } = useDroppable({ id: "trash" });

  return (
    <div
      ref={setNodeRef}
      className={[
        "mt-4 rounded-xl border-2 border-dashed p-4 text-center text-sm font-medium transition",
        isOver ? "border-rose-500 bg-rose-50 text-rose-700" : "border-slate-300 text-slate-500",
      ].join(" ")}
    >
      Drag here to delete
    </div>
  );
}
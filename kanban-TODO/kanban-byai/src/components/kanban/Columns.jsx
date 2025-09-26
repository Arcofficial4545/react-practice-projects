import { useDroppable } from '@dnd-kit/core';
import TaskCard from "./TaskCard";

export default function Column({ id, title, items }) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={[
        "min-h-[260px] rounded-xl border p-3 transition",
        isOver ? "border-sky-400 bg-sky-50 shadow" : "border-slate-200 bg-white",
      ].join(" ")}
    >
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-700">{title}</h3>
        <span className="text-xs text-slate-500">{items.length}</span>
      </div>

      <div className="space-y-2">
        {items.map((t) => (
          <TaskCard key={t.id} task={t} />
        ))}
      </div>

      {items.length === 0 && (
        <div className="mt-8 rounded-lg border border-dashed border-slate-300 p-6 text-center text-xs text-slate-400">
          Drop here
        </div>
      )}
    </div>
  );
}
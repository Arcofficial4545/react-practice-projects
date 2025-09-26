import React, { useMemo, useState } from "react";
import { DndContext } from "@dnd-kit/core";
import Column from './Column';
import TrashArea from './TrashArea';

const STATUSES = ["to-do", "in-progress", "done"];

export default function KanbanBoard({ initialTodos = [] }) {
  const [tasks, setTasks] = useState(initialTodos);
  const [text, setText] = useState("");

  const groups = useMemo(() => {
    const m = { "to-do": [], "in-progress": [], done: [] };
    tasks.forEach(t => m[t.status].push(t));
    return m;
  }, [tasks]); 

  function addTask(e) {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    setTasks((ts) => [...ts, { id: String(Date.now()), text: t, status: "to-do" }]);
    setText("");
  }

  function onDragEnd({ active, over }) {
    if (!over) return;
    const id = String(active.id);
    const target = String(over.id);
    if (target === "trash") {
      setTasks((ts) => ts.filter((t) => t.id !== id));
    } else if (STATUSES.includes(target)) {
      setTasks((ts) => ts.map((t) => (t.id === id ? { ...t, status: target } : t)));
    }
  }

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-2xl font-semibold text-slate-800 mb-4">Kanban Board</h1>

      <form onSubmit={addTask} className="flex gap-2 mb-4">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task…"
          className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
        />
        <button
          type="submit"
          className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 active:bg-sky-800"
        >
          Add
        </button>
      </form>

      <DndContext onDragEnd={onDragEnd}>
        {/* Columns */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <Column id="to-do" title="To do" items={groups["to-do"]} />
          <Column id="in-progress" title="In progress" items={groups["in-progress"]} />
          <Column id="done" title="Done" items={groups["done"]} />
        </div>

        {/* Trash */}
        <TrashArea />
      </DndContext>
    </div>
  );
}
import React from "react";
import KanbanBoard from "./components/kanban/KanbanBoard";

const initialTodos = [
  { id: "1", text: "buy milk", status: "to-do" },
  { id: "2", text: "wash bike", status: "in-progress" },
  { id: "3", text: "do the budget", status: "done" },
  { id: "4", text: "call jane", status: "to-do" },
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#061F39] justify-center flex items-center w-full">
      <KanbanBoard initialTodos={initialTodos} />
    </div>
  );
}

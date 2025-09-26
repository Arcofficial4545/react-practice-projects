// // 📁 File Structure
// // src/
// // ├── App.jsx
// // ├── components/kanban/
// // │   ├── KanbanBoard.jsx
// // │   ├── Column.jsx
// // │   ├── TaskCard.jsx
// // │   ├── TaskInput.jsx
// // │   └── TrashArea.jsx
// // ├── hooks/
// // │   └── useTasks.js
// // └── utils/
// //     └── taskUtils.js






// bchgg h j

// // 🔧 Complete Fixed Codebase
// App.jsx
// import React from "react";
// import KanbanBoard from "./components/kanban/KanbanBoard";

// const initialTodos = [
//   { id: "1", text: "buy milk", status: "to-do" },
//   { id: "2", text: "wash bike", status: "in-progress" },
//   { id: "3", text: "do the budget", status: "done" },
//   { id: "4", text: "call jane", status: "to-do" },
// ];

// export default function App() {
//   return (
//     <div className="min-h-screen bg-[#061F39] justify-center flex items-center w-full">
//       <KanbanBoard initialTodos={initialTodos} />
//     </div>
//   );
// }













// components/kanban/KanbanBoard.jsx
// import React, { useMemo, useState } from "react";
// import { DndContext } from "@dnd-kit/core";
// import Column from './Column';
// import TrashArea from './TrashArea';

// const STATUSES = ["to-do", "in-progress", "done"];

// export default function KanbanBoard({ initialTodos = [] }) {
//   const [tasks, setTasks] = useState(initialTodos);
//   const [text, setText] = useState("");

//   const groups = useMemo(() => {
//     const m = { "to-do": [], "in-progress": [], done: [] };
//     tasks.forEach(t => m[t.status].push(t));
//     return m;
//   }, [tasks]); 

//   function addTask(e) {
//     e.preventDefault();
//     const t = text.trim();
//     if (!t) return;
//     setTasks((ts) => [...ts, { id: String(Date.now()), text: t, status: "to-do" }]);
//     setText("");
//   }

//   function onDragEnd({ active, over }) {
//     if (!over) return;
//     const id = String(active.id);
//     const target = String(over.id);
//     if (target === "trash") {
//       setTasks((ts) => ts.filter((t) => t.id !== id));
//     } else if (STATUSES.includes(target)) {
//       setTasks((ts) => ts.map((t) => (t.id === id ? { ...t, status: target } : t)));
//     }
//   }

//   return (
//     <div className="mx-auto max-w-5xl">
//       <h1 className="text-2xl font-semibold text-slate-800 mb-4">Kanban Board</h1>

//       <form onSubmit={addTask} className="flex gap-2 mb-4">
//         <input
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//           placeholder="Add a task…"
//           className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
//         />
//         <button
//           type="submit"
//           className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 active:bg-sky-800"
//         >
//           Add
//         </button>
//       </form>

//       <DndContext onDragEnd={onDragEnd}>
//         {/* Columns */}
//         <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
//           <Column id="to-do" title="To do" items={groups["to-do"]} />
//           <Column id="in-progress" title="In progress" items={groups["in-progress"]} />
//           <Column id="done" title="Done" items={groups["done"]} />
//         </div>

//         {/* Trash */}
//         <TrashArea />
//       </DndContext>
//     </div>
//   );
// }
// components/kanban/Column.jsx
// import { useDroppable } from '@dnd-kit/core';
// import TaskCard from "./TaskCard";

// export default function Column({ id, title, items }) {
//   const { setNodeRef, isOver } = useDroppable({ id });

//   return (
//     <div
//       ref={setNodeRef}
//       className={[
//         "min-h-[260px] rounded-xl border p-3 transition",
//         isOver ? "border-sky-400 bg-sky-50 shadow" : "border-slate-200 bg-white",
//       ].join(" ")}
//     >
//       <div className="mb-2 flex items-center justify-between">
//         <h3 className="text-sm font-semibold text-slate-700">{title}</h3>
//         <span className="text-xs text-slate-500">{items.length}</span>
//       </div>

//       <div className="space-y-2">
//         {items.map((t) => (
//           <TaskCard key={t.id} task={t} />
//         ))}
//       </div>

//       {items.length === 0 && (
//         <div className="mt-8 rounded-lg border border-dashed border-slate-300 p-6 text-center text-xs text-slate-400">
//           Drop here
//         </div>
//       )}
//     </div>
//   );
// }
// components/kanban/TaskCard.jsx
// import React from 'react';
// import { useDraggable } from '@dnd-kit/core';

// export default function TaskCard({ task }) {
//   const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ 
//     id: task.id 
//   });

//   const style = transform ? {
//     transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`
//   } : undefined;

//   return (
//     <div
//       ref={setNodeRef}
//       {...listeners}
//       {...attributes}
//       style={style}
//       className={[
//         "cursor-grab rounded-lg border bg-white p-3 text-sm text-slate-800",
//         "border-slate-200 shadow-sm hover:shadow",
//         isDragging ? "bg-sky-50" : "",
//       ].join(" ")}
//     >
//       {task.text}
//     </div>
//   );
// }
// components/kanban/TrashArea.jsx
// import React from 'react';
// import { useDroppable } from '@dnd-kit/core';

// export default function TrashArea() {
//   const { setNodeRef, isOver } = useDroppable({ id: "trash" });

//   return (
//     <div
//       ref={setNodeRef}
//       className={[
//         "mt-4 rounded-xl border-2 border-dashed p-4 text-center text-sm font-medium transition",
//         isOver ? "border-rose-500 bg-rose-50 text-rose-700" : "border-slate-300 text-slate-500",
//       ].join(" ")}
//     >
//       Drag here to delete
//     </div>
//   );
// }
// components/kanban/TaskInput.jsx

// import React, { useState } from 'react';

// export default function TaskInput({ onAddTask }) {
//   const [inputValue, setInputValue] = useState('');
  
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (inputValue.trim()) {
//       onAddTask(inputValue.trim());
//       setInputValue('');
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="mb-8">
//       <div className="flex gap-3 max-w-md mx-auto">
//         <input
//           type="text"
//           value={inputValue}
//           onChange={(e) => setInputValue(e.target.value)}
//           placeholder="Add a new task... (Press Enter)"
//           className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg 
//                    focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200
//                    transition-all duration-200"
//         />
//         <button
//           type="submit"
//           className="px-6 py-3 bg-blue-500 text-white rounded-lg 
//                    hover:bg-blue-600 active:bg-blue-700
//                    transition-colors duration-200 
//                    flex items-center gap-2 font-medium
//                    disabled:bg-gray-400 disabled:cursor-not-allowed"
//           disabled={!inputValue.trim()}
//         >
//           Add Task
//         </button>
//       </div>
//     </form>
//   );
// }
// hooks/useTasks.js
// import { useState } from 'react';
// import { taskUtils } from '../utils/taskUtils';

// export const useTasks = (initialTasks = []) => {
//   const [tasks, setTasks] = useState(initialTasks);

//   const addTask = (text) => {
//     if (!taskUtils.isValidTaskText(text)) {
//       console.log('❌ Invalid task text:', text);
//       return false;
//     }
    
//     const newTask = {
//       id: taskUtils.generateTaskId(),
//       text: text.trim(),
//       status: 'to-do',
//       createdAt: new Date().toISOString()
//     };
    
//     console.log('✅ Adding new task:', newTask);
    
//     setTasks(prevTasks => {
//       const newTasks = [...prevTasks, newTask];
//       console.log('📋 Updated tasks array:', newTasks);
//       return newTasks;
//     });
    
//     return true;
//   };

//   const moveTask = (taskId, newStatus) => {
//     console.log(`🚀 Moving task ${taskId} to ${newStatus}`);
    
//     setTasks(prevTasks => {
//       const updatedTasks = taskUtils.updateTaskStatus(prevTasks, taskId, newStatus);
//       console.log('📋 Tasks after move:', updatedTasks);
//       return updatedTasks;
//     });
//   };

//   const deleteTask = (taskId) => {
//     console.log(`🗑️ Deleting task ${taskId}`);
    
//     setTasks(prevTasks => {
//       const filteredTasks = taskUtils.removeTask(prevTasks, taskId);
//       console.log('📋 Tasks after deletion:', filteredTasks);
//       return filteredTasks;
//     });
//   };

//   const getTasksForColumn = (status) => {
//     return taskUtils.getTasksByStatus(tasks, status);
//   };

//   return {
//     tasks,
//     addTask,
//     moveTask,
//     deleteTask,
//     getTasksForColumn,
//     totalTasks: tasks.length
//   };
// };
// utils/taskUtils.js
// export const taskUtils = {
//   generateTaskId: () => {
//     return Date.now() + Math.random();
//   },

//   getTasksByStatus: (tasks, status) => {
//     return tasks.filter(task => task.status === status);
//   },

//   updateTaskStatus: (tasks, taskId, newStatus) => {
//     return tasks.map(task => 
//       task.id === taskId 
//         ? { ...task, status: newStatus }
//         : task
//     );
//   },

//   removeTask: (tasks, taskId) => {
//     return tasks.filter(task => task.id !== taskId);
//   },

//   isValidTaskText: (text) => {
//     return text && text.trim().length > 0;
//   }
// };
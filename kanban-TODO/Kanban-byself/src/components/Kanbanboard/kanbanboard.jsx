import React, { useState } from 'react';
import Column from './coulmn';
const startingTasks = [
  { id: 1, text: "buy milk", status: "to-do" },
  { id: 2, text: "wash bike", status: "in-progress" },
  { id: 3, text: "do the budget", status: "done" },
  { id: 4, text: "call jane", status: "to-do" },
];

const Kanbanboard = () => {
  const [tasks, setTasks] = useState(startingTasks);

  const moveTask = (taskId, newStatus) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, status: newStatus } 
        : task                           
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  return (
    <div className="bg-blue-900 min-h-screen p-6">
      
      {/* Title */}
      <h1 className="text-white text-3xl text-center mb-8">
        Kanban Board
      </h1>

      {/* Three Columns */}
      <div className="flex gap-6 justify-center">
        
        {/* To Do Column */}
        <Column 
          title="To Do"
          status="to-do"
          tasks={tasks}
          moveTask={moveTask}
          deleteTask={deleteTask}
        />

        {/* In Progress Column */}
        <Column 
          title="In Progress"
          status="in-progress"
          tasks={tasks}
          moveTask={moveTask}
          deleteTask={deleteTask}
        />

        {/* Done Column */}
        <Column 
          title="Done"
          status="done"
          tasks={tasks}
          moveTask={moveTask}
          deleteTask={deleteTask}
        />

      </div>
    </div>
  );
};

export default Kanbanboard;
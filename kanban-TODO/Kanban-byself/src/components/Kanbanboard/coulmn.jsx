import React, { PureComponent } from 'react'
import TaskCard from './taskcard'
const Column = ({ title, status, tasks, onTaskMove }) => {
  
  const columnTasks = tasks.filter(task => task.status === status);

  // 1. Allow dropping
  const handleDragOver = (e) => {
    e.preventDefault(); 
  };

  // 2. When something is dropped
  const handleDrop = (e) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain');
    onTaskMove(Number(taskId), status);
  };

  return (
    <div 
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className="bg-gray-100 p-4 rounded min-h-64 w-80"
    >
      <h3>{title}</h3>
      {columnTasks.map(task => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
};

export default Column;

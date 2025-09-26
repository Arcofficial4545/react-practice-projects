import { useState } from 'react';
import { taskUtils } from '../utils/taskUtils';

export const useTasks = (initialTasks = []) => {
  const [tasks, setTasks] = useState(initialTasks);

  const addTask = (text) => {
    if (!taskUtils.isValidTaskText(text)) {
      console.log('❌ Invalid task text:', text);
      return false;
    }
    
    const newTask = {
      id: taskUtils.generateTaskId(),
      text: text.trim(),
      status: 'to-do',
      createdAt: new Date().toISOString()
    };
    
    console.log('✅ Adding new task:', newTask);
    
    setTasks(prevTasks => {
      const newTasks = [...prevTasks, newTask];
      console.log('📋 Updated tasks array:', newTasks);
      return newTasks;
    });
    
    return true;
  };

  const moveTask = (taskId, newStatus) => {
    console.log(`🚀 Moving task ${taskId} to ${newStatus}`);
    
    setTasks(prevTasks => {
      const updatedTasks = taskUtils.updateTaskStatus(prevTasks, taskId, newStatus);
      console.log('📋 Tasks after move:', updatedTasks);
      return updatedTasks;
    });
  };

  const deleteTask = (taskId) => {
    console.log(`🗑️ Deleting task ${taskId}`);
    
    setTasks(prevTasks => {
      const filteredTasks = taskUtils.removeTask(prevTasks, taskId);
      console.log('📋 Tasks after deletion:', filteredTasks);
      return filteredTasks;
    });
  };

  const getTasksForColumn = (status) => {
    return taskUtils.getTasksByStatus(tasks, status);
  };

  return {
    tasks,
    addTask,
    moveTask,
    deleteTask,
    getTasksForColumn,
    totalTasks: tasks.length
  };
};
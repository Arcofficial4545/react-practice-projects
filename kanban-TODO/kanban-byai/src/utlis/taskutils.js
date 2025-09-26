export const taskUtils = {
  generateTaskId: () => {
    return Date.now() + Math.random();
  },

  getTasksByStatus: (tasks, status) => {
    return tasks.filter(task => task.status === status);
  },

  updateTaskStatus: (tasks, taskId, newStatus) => {
    return tasks.map(task => 
      task.id === taskId 
        ? { ...task, status: newStatus }
        : task
    );
  },

  removeTask: (tasks, taskId) => {
    return tasks.filter(task => task.id !== taskId);
  },

  isValidTaskText: (text) => {
    return text && text.trim().length > 0;
  }
};
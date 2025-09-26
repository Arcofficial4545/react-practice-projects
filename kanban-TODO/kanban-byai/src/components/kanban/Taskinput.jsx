import React, { useState } from 'react';

export default function TaskInput({ onAddTask }) {
  const [inputValue, setInputValue] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAddTask(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div className="flex gap-3 max-w-md mx-auto">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a new task... (Press Enter)"
          className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg 
                   focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200
                   transition-all duration-200"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-blue-500 text-white rounded-lg 
                   hover:bg-blue-600 active:bg-blue-700
                   transition-colors duration-200 
                   flex items-center gap-2 font-medium
                   disabled:bg-gray-400 disabled:cursor-not-allowed"
          disabled={!inputValue.trim()}
        >
          Add Task
        </button>
      </div>
    </form>
  );
}
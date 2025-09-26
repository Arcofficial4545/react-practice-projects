// TaskCard.jsx - SIMPLE VERSION
const TaskCard = ({ task }) => {
  
  // 1. When drag starts
  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', task.id);
    console.log(`Dragging: ${task.text}`);
  };

  return (
    <div 
      draggable
      onDragStart={handleDragStart}
      className="bg-white p-3 mb-2 rounded border cursor-move"
    >
      {task.text}
    </div>
  );
};



export default TaskCard
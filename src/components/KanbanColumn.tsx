
import React from 'react';
import { Droppable, Draggable } from '@hello-pangea/dnd';
import { Column } from '@/types/task';
import TaskCard from './TaskCard';
import { Plus } from 'lucide-react';

interface KanbanColumnProps {
  column: Column;
  onAddTask: (columnId: string) => void;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ column, onAddTask }) => {
  const getColumnStyle = (columnId: string) => {
    switch (columnId) {
      case 'pending':
        return 'bg-gradient-to-b from-red-900/20 to-red-800/10 border-red-500/30';
      case 'in-progress':
        return 'bg-gradient-to-b from-blue-900/20 to-purple-800/10 border-blue-500/30';
      case 'completed':
        return 'bg-gradient-to-b from-green-900/20 to-teal-800/10 border-green-500/30';
      default:
        return 'bg-gradient-to-b from-gray-900/20 to-gray-800/10 border-gray-500/30';
    }
  };

  const getHeaderColor = (columnId: string) => {
    switch (columnId) {
      case 'pending':
        return 'text-red-400';
      case 'in-progress':
        return 'text-blue-400';
      case 'completed':
        return 'text-green-400';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <div className={`rounded-lg border p-4 min-h-[600px] flex flex-col ${getColumnStyle(column.id)}`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className={`text-xl font-bold ${getHeaderColor(column.id)}`}>
          {column.title}
        </h2>
        <button
          onClick={() => onAddTask(column.id)}
          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
        >
          <Plus size={20} className="text-white" />
        </button>
      </div>

      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            className={`flex-1 ${snapshot.isDraggingOver ? 'bg-white/5 rounded-lg' : ''}`}
          >
            {column.tasks.map((task, index) => (
              <Draggable key={task.id} draggableId={task.id} index={index}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className={snapshot.isDragging ? 'rotate-3 scale-105' : ''}
                  >
                    <TaskCard task={task} index={index} />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default KanbanColumn;

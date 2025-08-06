
import React, { useState } from 'react';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { Column, Task } from '@/types/task';
import KanbanColumn from './KanbanColumn';
import TaskModal from './TaskModal';
import { Search, Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useTasks } from '@/hooks/useTasks';

const KanbanBoard: React.FC = () => {
  const { tasks, updateTask, addTask } = useTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedColumnId, setSelectedColumnId] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Generate columns based on current tasks
  const columns: Column[] = [
    {
      id: 'pending',
      title: 'Pendente',
      tasks: tasks.filter(task => task.status === 'pending')
    },
    {
      id: 'in-progress',
      title: 'Realizando',
      tasks: tasks.filter(task => task.status === 'in-progress')
    },
    {
      id: 'completed',
      title: 'Concluída',
      tasks: tasks.filter(task => task.status === 'completed')
    }
  ];

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    // Update task status based on destination column
    updateTask(draggableId, {
      status: destination.droppableId as 'pending' | 'in-progress' | 'completed'
    });
  };

  const handleAddTask = (columnId: string) => {
    setSelectedColumnId(columnId);
    setIsModalOpen(true);
  };

  const handleSaveTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    addTask(taskData);
  };

  const filteredColumns = columns.map(column => ({
    ...column,
    tasks: column.tasks.filter(task =>
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }));

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-5xl font-bold text-white">Kanban</h1>
          
          <div className="flex items-center gap-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                placeholder="Buscar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-4 py-3 bg-gray-800 border-gray-600 text-white w-80 rounded-xl"
              />
            </div>
            
            <Button
              onClick={() => handleAddTask('pending')}
              className="bg-transparent border-none text-white hover:bg-gray-800 px-6 py-3 text-lg"
            >
              Nova atividade
            </Button>
          </div>
        </div>

        <DragDropContext onDragEnd={onDragEnd}>
          <div className="grid grid-cols-3 gap-8">
            {filteredColumns.map(column => (
              <KanbanColumn
                key={column.id}
                column={column}
                onAddTask={handleAddTask}
              />
            ))}
          </div>
        </DragDropContext>

        <TaskModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveTask}
          columnId={selectedColumnId}
        />
      </div>
    </div>
  );
};

export default KanbanBoard;

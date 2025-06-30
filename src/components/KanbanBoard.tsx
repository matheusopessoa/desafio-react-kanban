
import React, { useState } from 'react';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { Column } from '@/types/task';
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

  const handleSaveTask = (taskData: any) => {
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
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
          <h1 className="text-4xl font-bold text-white">Kanban</h1>
          
          <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                placeholder="Buscar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-gray-800 border-gray-700 text-white w-full sm:w-64"
              />
            </div>
            
            <Button
              onClick={() => handleAddTask('pending')}
              className="bg-blue-600 hover:bg-blue-700 flex items-center gap-2"
            >
              <Plus size={20} />
              Nova atividade
            </Button>
          </div>
        </div>

        <DragDropContext onDragEnd={onDragEnd}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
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

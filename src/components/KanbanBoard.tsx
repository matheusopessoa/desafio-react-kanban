
import React, { useState } from 'react';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { Task, Column } from '@/types/task';
import KanbanColumn from './KanbanColumn';
import TaskModal from './TaskModal';
import { Search, Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Tablet view',
    description: 'Interface para exibição em tablets, com layout responsivo e componentes otimizados',
    priority: 'High',
    status: 'pending',
    createdAt: '2024-06-30',
    tags: ['UI', 'Responsive']
  },
  {
    id: '2',
    title: 'Audio recording in note',
    description: 'Mostrar áudio em uma nota e interface de reprodução para notas com áudio',
    priority: 'High',
    status: 'pending',
    createdAt: '2024-06-29',
    tags: ['Audio', 'Notes']
  },
  {
    id: '3',
    title: 'Mobile view',
    description: 'Funções para aplicações web responsivas e nativas. Nota: Android e iOS precisarão de ícones únicos de compartilhamento.',
    priority: 'Medium',
    status: 'in-progress',
    createdAt: '2024-06-28',
    tags: ['Mobile', 'Responsive']
  },
  {
    id: '4',
    title: 'Audio recording',
    description: 'Interface para quando está gravando uma nova nota de áudio',
    priority: 'Low',
    status: 'completed',
    createdAt: '2024-06-27',
    tags: ['Audio', 'Recording']
  }
];

const KanbanBoard: React.FC = () => {
  const [columns, setColumns] = useState<Column[]>([
    {
      id: 'pending',
      title: 'Pendente',
      tasks: initialTasks.filter(task => task.status === 'pending')
    },
    {
      id: 'in-progress',
      title: 'Realizando',
      tasks: initialTasks.filter(task => task.status === 'in-progress')
    },
    {
      id: 'completed',
      title: 'Concluída',
      tasks: initialTasks.filter(task => task.status === 'completed')
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedColumnId, setSelectedColumnId] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const sourceColumn = columns.find(col => col.id === source.droppableId);
    const destinationColumn = columns.find(col => col.id === destination.droppableId);

    if (!sourceColumn || !destinationColumn) return;

    const draggedTask = sourceColumn.tasks[source.index];
    
    // Update task status based on destination column
    const updatedTask = {
      ...draggedTask,
      status: destination.droppableId as 'pending' | 'in-progress' | 'completed'
    };

    if (sourceColumn === destinationColumn) {
      // Moving within the same column
      const newTasks = Array.from(sourceColumn.tasks);
      newTasks.splice(source.index, 1);
      newTasks.splice(destination.index, 0, updatedTask);

      const newColumns = columns.map(col =>
        col.id === sourceColumn.id
          ? { ...col, tasks: newTasks }
          : col
      );

      setColumns(newColumns);
    } else {
      // Moving to a different column
      const sourceTasks = Array.from(sourceColumn.tasks);
      const destinationTasks = Array.from(destinationColumn.tasks);

      sourceTasks.splice(source.index, 1);
      destinationTasks.splice(destination.index, 0, updatedTask);

      const newColumns = columns.map(col => {
        if (col.id === sourceColumn.id) {
          return { ...col, tasks: sourceTasks };
        }
        if (col.id === destinationColumn.id) {
          return { ...col, tasks: destinationTasks };
        }
        return col;
      });

      setColumns(newColumns);
    }
  };

  const handleAddTask = (columnId: string) => {
    setSelectedColumnId(columnId);
    setIsModalOpen(true);
  };

  const handleSaveTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };

    const newColumns = columns.map(col =>
      col.id === selectedColumnId
        ? { ...col, tasks: [...col.tasks, newTask] }
        : col
    );

    setColumns(newColumns);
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

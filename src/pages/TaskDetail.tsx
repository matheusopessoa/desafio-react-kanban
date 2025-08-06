
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Tag, Edit, Save, X, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTasks } from '@/hooks/useTasks';
import { Task } from '@/types/task';
import { toast } from 'sonner';

const TaskDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { tasks, updateTask, deleteTask } = useTasks();
  const [isEditing, setIsEditing] = useState(false);

  const task = tasks.find(t => t.id === id);

  const [editedTask, setEditedTask] = useState<Task>(task || {
    id: '',
    title: '',
    description: '',
    priority: 'Medium',
    status: 'pending',
    createdAt: '',
    tags: []
  });

  if (!task) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Task não encontrada</h1>
          <Button onClick={() => navigate('/')} className="bg-blue-600 hover:bg-blue-700">
            Voltar ao Kanban
          </Button>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    if (!editedTask.title.trim()) {
      toast.error('O título é obrigatório');
      return;
    }

    updateTask(task.id, {
      title: editedTask.title,
      description: editedTask.description,
      priority: editedTask.priority,
      status: editedTask.status,
      tags: editedTask.tags
    });
    
    toast.success('Task atualizada com sucesso!');
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedTask(task);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm('Tem certeza que deseja excluir esta task?')) {
      deleteTask(task.id);
      toast.success('Task excluída com sucesso!');
      navigate('/');
    }
  };

  const handleTagsChange = (value: string) => {
    const tags = value.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
    setEditedTask({ ...editedTask, tags });
  };

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header with task title and actions */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              onClick={() => navigate('/')}
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-white hover:bg-gray-800 p-2"
            >
              <ArrowLeft size={20} />
            </Button>
            
            {isEditing ? (
              <Input
                value={editedTask.title}
                onChange={(e) => setEditedTask({ ...editedTask, title: e.target.value })}
                className="text-3xl font-bold bg-transparent border-none p-0 text-white text-3xl focus:outline-none focus:ring-0"
                placeholder="Título da task"
              />
            ) : (
              <h1 className="text-3xl font-bold text-white">{task.title}</h1>
            )}
          </div>
          
          <div className="flex items-center gap-3">
            {/* Status Dropdown */}
            {isEditing ? (
              <Select value={editedTask.status} onValueChange={(value: string) => setEditedTask({ ...editedTask, status: value as Task['status'] })}>
                <SelectTrigger className="w-32 bg-gray-800 border-gray-700 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="pending" className="text-white hover:bg-gray-700">Pendente</SelectItem>
                  <SelectItem value="in-progress" className="text-white hover:bg-gray-700">Em Progresso</SelectItem>
                  <SelectItem value="completed" className="text-white hover:bg-gray-700">Concluída</SelectItem>
                </SelectContent>
              </Select>
            ) : (
              <Select value={task.status} onValueChange={(value: string) => updateTask(task.id, { status: value as Task['status'] })}>
                <SelectTrigger className="w-32 bg-gray-800 border-gray-700 text-white">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="pending" className="text-white hover:bg-gray-700">Pendente</SelectItem>
                  <SelectItem value="in-progress" className="text-white hover:bg-gray-700">Em Progresso</SelectItem>
                  <SelectItem value="completed" className="text-white hover:bg-gray-700">Concluída</SelectItem>
                </SelectContent>
              </Select>
            )}
            
            {/* Delete Button */}
            <Button
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2"
            >
              Deletar atividade
            </Button>
            
            {/* Edit Button */}
            {!isEditing ? (
              <Button
                onClick={() => setIsEditing(true)}
                variant="outline"
                className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white"
              >
                Editar informações
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button
                  onClick={handleSave}
                  className="bg-green-600 hover:bg-green-700"
                >
                  Salvar
                </Button>
                <Button
                  onClick={handleCancel}
                  variant="outline"
                  className="border-gray-600 text-gray-300 hover:bg-gray-700"
                >
                  Cancelar
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Description Section */}
        <div className="mb-8">
          <h2 className="text-lg font-medium text-white mb-4">Descrição</h2>
          {isEditing ? (
            <Textarea
              value={editedTask.description}
              onChange={(e) => setEditedTask({ ...editedTask, description: e.target.value })}
              className="bg-gray-800 border-gray-700 text-white min-h-[200px] resize-none"
              placeholder="Interface for when recording a new audio note"
            />
          ) : (
            <div className="bg-gray-800 border border-gray-700 rounded-md p-4 min-h-[200px]">
              <p className="text-gray-300 leading-relaxed">
                {task.description}
              </p>
            </div>
          )}
        </div>

        {/* Additional Info - Priority and Tags */}
        {isEditing && (
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium text-white mb-3">Prioridade</h3>
              <Select value={editedTask.priority} onValueChange={(value: string) => setEditedTask({ ...editedTask, priority: value as Task['priority'] })}>
                <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="High" className="text-white hover:bg-gray-700">High</SelectItem>
                  <SelectItem value="Medium" className="text-white hover:bg-gray-700">Medium</SelectItem>
                  <SelectItem value="Low" className="text-white hover:bg-gray-700">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-white mb-3">Tags</h3>
              <Input
                value={editedTask.tags?.join(', ') || ''}
                onChange={(e) => handleTagsChange(e.target.value)}
                className="bg-gray-800 border-gray-700 text-white"
                placeholder="Separe as tags por vírgula"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskDetail;


import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Tag, Edit, Save, X, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTasks } from '@/hooks/useTasks';
import { toast } from 'sonner';

const TaskDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { tasks, updateTask, deleteTask } = useTasks();
  const [isEditing, setIsEditing] = useState(false);

  const task = tasks.find(t => t.id === id);

  const [editedTask, setEditedTask] = useState(task || {
    title: '',
    description: '',
    priority: 'Medium' as const,
    status: 'pending' as const,
    tags: []
  });

  if (!task) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Task não encontrada</h1>
          <Button onClick={() => navigate('/')} className="bg-blue-600 hover:bg-blue-700">
            Voltar ao Kanban
          </Button>
        </div>
      </div>
    );
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-red-500';
      case 'Medium':
        return 'bg-yellow-500';
      case 'Low':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'text-red-400 bg-red-400/10 border-red-400/30';
      case 'in-progress':
        return 'text-blue-400 bg-blue-400/10 border-blue-400/30';
      case 'completed':
        return 'text-green-400 bg-green-400/10 border-green-400/30';
      default:
        return 'text-gray-400 bg-gray-400/10 border-gray-400/30';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Pendente';
      case 'in-progress':
        return 'Em Progresso';
      case 'completed':
        return 'Concluída';
      default:
        return status;
    }
  };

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
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button
            onClick={() => navigate('/')}
            variant="outline"
            size="sm"
            className="border-gray-600 text-gray-300 hover:bg-gray-700"
          >
            <ArrowLeft size={16} className="mr-2" />
            Voltar
          </Button>
          
          {!isEditing ? (
            <div className="flex gap-2">
              <Button
                onClick={() => setIsEditing(true)}
                size="sm"
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Edit size={16} className="mr-2" />
                Editar
              </Button>
              <Button
                onClick={handleDelete}
                size="sm"
                variant="destructive"
              >
                <Trash2 size={16} className="mr-2" />
                Excluir
              </Button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Button
                onClick={handleSave}
                size="sm"
                className="bg-green-600 hover:bg-green-700"
              >
                <Save size={16} className="mr-2" />
                Salvar
              </Button>
              <Button
                onClick={handleCancel}
                variant="outline"
                size="sm"
                className="border-gray-600 text-gray-300 hover:bg-gray-700"
              >
                <X size={16} className="mr-2" />
                Cancelar
              </Button>
            </div>
          )}
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-8">
          <div className="mb-6">
            {isEditing ? (
              <Input
                value={editedTask.title}
                onChange={(e) => setEditedTask({ ...editedTask, title: e.target.value })}
                className="text-3xl font-bold bg-transparent border-none p-0 text-white text-3xl"
                placeholder="Título da task"
              />
            ) : (
              <h1 className="text-3xl font-bold text-white mb-4">{task.title}</h1>
            )}
            
            <div className="flex flex-wrap items-center gap-4 mt-4">
              <div className="flex items-center gap-2">
                <span className="text-gray-400">Status:</span>
                {isEditing ? (
                  <Select value={editedTask.status} onValueChange={(value: any) => setEditedTask({ ...editedTask, status: value })}>
                    <SelectTrigger className="w-32 bg-gray-700 border-gray-600">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pendente</SelectItem>
                      <SelectItem value="in-progress">Em Progresso</SelectItem>
                      <SelectItem value="completed">Concluída</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(task.status)}`}>
                    {getStatusLabel(task.status)}
                  </span>
                )}
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-gray-400">Prioridade:</span>
                {isEditing ? (
                  <Select value={editedTask.priority} onValueChange={(value: any) => setEditedTask({ ...editedTask, priority: value })}>
                    <SelectTrigger className="w-24 bg-gray-700 border-gray-600">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <span className={`px-3 py-1 rounded text-sm font-medium ${getPriorityColor(task.priority)} text-white`}>
                    {task.priority}
                  </span>
                )}
              </div>
              
              <div className="flex items-center gap-2 text-gray-400">
                <Calendar size={16} />
                <span>{new Date(task.createdAt).toLocaleDateString('pt-BR')}</span>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold text-white mb-3">Descrição</h2>
            {isEditing ? (
              <Textarea
                value={editedTask.description}
                onChange={(e) => setEditedTask({ ...editedTask, description: e.target.value })}
                className="bg-gray-700 border-gray-600 text-white min-h-[150px]"
                placeholder="Descrição da task..."
              />
            ) : (
              <div className="text-gray-300 leading-relaxed bg-gray-700/50 p-4 rounded-lg">
                {task.description}
              </div>
            )}
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
              <Tag size={20} />
              Tags
            </h2>
            {isEditing ? (
              <Input
                value={editedTask.tags?.join(', ') || ''}
                onChange={(e) => handleTagsChange(e.target.value)}
                className="bg-gray-700 border-gray-600 text-white"
                placeholder="Separe as tags por vírgula"
              />
            ) : (
              <div className="flex flex-wrap gap-2">
                {task.tags && task.tags.length > 0 ? (
                  task.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full text-sm border border-blue-600/30"
                    >
                      {tag}
                    </span>
                  ))
                ) : (
                  <span className="text-gray-400">Nenhuma tag</span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;

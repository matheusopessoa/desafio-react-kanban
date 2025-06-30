
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Tag, Edit, Save, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

// Simulando dados - em um app real, isso viria de um estado global ou API
const mockTasks = [
  {
    id: '1',
    title: 'Tablet view',
    description: 'Interface para exibição em tablets, com layout responsivo e componentes otimizados para telas médias. Precisa considerar orientação portrait e landscape.',
    priority: 'High',
    status: 'pending',
    createdAt: '2024-06-30',
    tags: ['UI', 'Responsive', 'Tablet']
  },
  {
    id: '2',
    title: 'Audio recording in note',
    description: 'Mostrar áudio em uma nota e interface de reprodução para notas com áudio. Implementar controles de play/pause, timeline e visualização de ondas sonoras.',
    priority: 'High',
    status: 'pending',
    createdAt: '2024-06-29',
    tags: ['Audio', 'Notes', 'Player']
  },
  {
    id: '3',
    title: 'Mobile view',
    description: 'Funções para aplicações web responsivas e nativas. Nota: Android e iOS precisarão de ícones únicos de compartilhamento. Implementar gestos nativos e navegação otimizada.',
    priority: 'Medium',
    status: 'in-progress',
    createdAt: '2024-06-28',
    tags: ['Mobile', 'Responsive', 'Native']
  },
  {
    id: '4',
    title: 'Audio recording',
    description: 'Interface para quando está gravando uma nova nota de áudio. Inclui indicadores visuais de gravação, controles de pausa/retomada e preview antes de salvar.',
    priority: 'Low',
    status: 'completed',
    createdAt: '2024-06-27',
    tags: ['Audio', 'Recording', 'UI']
  }
];

const TaskDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  const task = mockTasks.find(t => t.id === id);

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
    // Em um app real, aqui salvaria no estado global ou API
    console.log('Salvando task:', editedTask);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedTask(task);
    setIsEditing(false);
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
            <Button
              onClick={() => setIsEditing(true)}
              size="sm"
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Edit size={16} className="mr-2" />
              Editar
            </Button>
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
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(task.status)}`}>
                  {getStatusLabel(task.status)}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-gray-400">Prioridade:</span>
                <span className={`px-3 py-1 rounded text-sm font-medium ${getPriorityColor(task.priority)} text-white`}>
                  {task.priority}
                </span>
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

          {task.tags && task.tags.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
                <Tag size={20} />
                Tags
              </h2>
              <div className="flex flex-wrap gap-2">
                {task.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full text-sm border border-blue-600/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;

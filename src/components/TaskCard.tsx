
import React from 'react';
import { Task } from '@/types/task';
import { useNavigate } from 'react-router-dom';
import { Calendar, Tag } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  index: number;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, index }) => {
  const navigate = useNavigate();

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

  const getStatusGradient = (status: string) => {
    switch (status) {
      case 'pending':
        return 'from-red-500/10 to-red-600/20 border-red-500/30';
      case 'in-progress':
        return 'from-blue-500/10 to-purple-600/20 border-blue-500/30';
      case 'completed':
        return 'from-green-500/10 to-teal-600/20 border-green-500/30';
      default:
        return 'from-gray-500/10 to-gray-600/20 border-gray-500/30';
    }
  };

  const handleCardClick = () => {
    navigate(`/task/${task.id}`);
  };

  return (
    <div
      className={`bg-gradient-to-br ${getStatusGradient(task.status)} 
        border rounded-lg p-4 mb-3 cursor-pointer hover:shadow-lg 
        transition-all duration-200 hover:scale-[1.02] backdrop-blur-sm`}
      onClick={handleCardClick}
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-white text-lg leading-tight">
          {task.title}
        </h3>
        <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(task.priority)} text-white`}>
          {task.priority}
        </span>
      </div>
      
      <p className="text-gray-300 text-sm mb-3 line-clamp-2">
        {task.description}
      </p>
      
      <div className="flex items-center justify-between text-xs text-gray-400">
        <div className="flex items-center gap-1">
          <Calendar size={12} />
          <span>{new Date(task.createdAt).toLocaleDateString('pt-BR')}</span>
        </div>
        
        {task.tags && task.tags.length > 0 && (
          <div className="flex items-center gap-1">
            <Tag size={12} />
            <span>{task.tags[0]}</span>
            {task.tags.length > 1 && <span>+{task.tags.length - 1}</span>}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;

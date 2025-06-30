
import React from 'react';
import { Task } from '@/types/task';
import { useNavigate } from 'react-router-dom';

interface TaskCardProps {
  task: Task;
  index: number;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, index }) => {
  const navigate = useNavigate();

  const getCardColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-red-500';
      case 'in-progress':
        return 'bg-blue-500';
      case 'completed':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getPriorityBadgeColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-red-600/20 text-red-300 border border-red-500/30';
      case 'Medium':
        return 'bg-yellow-600/20 text-yellow-300 border border-yellow-500/30';
      case 'Low':
        return 'bg-green-600/20 text-green-300 border border-green-500/30';
      default:
        return 'bg-gray-600/20 text-gray-300 border border-gray-500/30';
    }
  };

  const handleCardClick = () => {
    navigate(`/task/${task.id}`);
  };

  return (
    <div
      className={`${getCardColor(task.status)} rounded-2xl p-6 cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-[1.02]`}
      onClick={handleCardClick}
    >
      <h3 className="font-bold text-white text-xl mb-3">
        {task.title}
      </h3>
      
      <p className="text-white/90 text-sm mb-4 leading-relaxed">
        {task.description}
      </p>
      
      <div className="flex items-center justify-between">
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityBadgeColor(task.priority)}`}>
          {task.priority}
        </span>
        
        {task.tags && task.tags.length > 0 && (
          <div className="flex gap-1">
            {task.tags.slice(0, 2).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-white/20 text-white/80 rounded text-xs"
              >
                {tag}
              </span>
            ))}
            {task.tags.length > 2 && (
              <span className="px-2 py-1 bg-white/20 text-white/80 rounded text-xs">
                +{task.tags.length - 2}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;

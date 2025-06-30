
import { useLocalStorage } from './useLocalStorage';
import { Task } from '@/types/task';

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

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('kanban-tasks', initialTasks);

  const addTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setTasks([...tasks, newTask]);
  };

  const updateTask = (taskId: string, updatedData: Partial<Task>) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId ? { ...task, ...updatedData } : task
    );
    setTasks(updatedTasks);
  };

  const deleteTask = (taskId: string) => {
    const updatedTasks = tasks.filter(task => task.id !== taskId);
    setTasks(updatedTasks);
  };

  const getTaskById = (taskId: string) => {
    return tasks.find(task => task.id === taskId);
  };

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    getTaskById
  };
}

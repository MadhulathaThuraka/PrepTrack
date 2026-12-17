import { useMemo, useState } from 'react';
import TaskFilters from './components/TaskFilters';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskSummary from './components/TaskSummary';
import type { TaskFilter } from './types';
import { useTasks } from './useTasks';
import './App.css';

const emptyMessages: Record<TaskFilter, string> = {
  all: 'No tasks yet. Add your first one above.',
  pending: 'No pending tasks. Nice work.',
  completed: 'No completed tasks yet.',
};

export default function App() {
  const { tasks, addTask, editTask, deleteTask, toggleTask } = useTasks();
  const [filter, setFilter] = useState<TaskFilter>('all');

  const visibleTasks = useMemo(() => {
    if (filter === 'pending') {
      return tasks.filter((task) => !task.completed);
    }
    if (filter === 'completed') {
      return tasks.filter((task) => task.completed);
    }
    return tasks;
  }, [tasks, filter]);

  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <main className="app">
      <header>
        <p className="eyebrow">My day</p>
        <h1>To-Do List</h1>
        <p className="subtitle">Add a task, check it off, and come back later. Your list stays in this browser.</p>
      </header>

      <TaskSummary total={tasks.length} completed={completedCount} />
      <TaskForm onAdd={addTask} />
      <TaskFilters value={filter} onChange={setFilter} />
      <TaskList
        tasks={visibleTasks}
        emptyMessage={emptyMessages[filter]}
        onToggle={toggleTask}
        onEdit={editTask}
        onDelete={deleteTask}
      />
    </main>
  );
}

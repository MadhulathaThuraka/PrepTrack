import { useEffect, useState } from 'react';
import type { Task } from './types';

const STORAGE_KEY = 'todo-tasks';

function isTask(value: unknown): value is Task {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const task = value as Task;
  return (
    typeof task.id === 'string' &&
    typeof task.text === 'string' &&
    typeof task.completed === 'boolean'
  );
}

function loadTasks(): Task[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return [];
    }

    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(isTask);
  } catch {
    return [];
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function addTask(text: string) {
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }

    const newTask: Task = {
      id: crypto.randomUUID(),
      text: trimmed,
      completed: false,
    };

    setTasks((current) => [newTask, ...current]);
  }

  function editTask(id: string, text: string) {
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }

    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, text: trimmed } : task)),
    );
  }

  function deleteTask(id: string) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function toggleTask(id: string) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  return { tasks, addTask, editTask, deleteTask, toggleTask };
}

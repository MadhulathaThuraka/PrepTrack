import { useState } from 'react';
import type { Task } from '../types';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (id: string, text: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskItem({ task, onToggle, onEdit, onDelete }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);

  function saveEdit() {
    const trimmed = draft.trim();
    if (!trimmed) {
      return;
    }

    onEdit(task.id, trimmed);
    setIsEditing(false);
  }

  function cancelEdit() {
    setDraft(task.text);
    setIsEditing(false);
  }

  return (
    <li className={task.completed ? 'task completed' : 'task'}>
      <label className="check">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className="sr-only">
          {task.completed ? 'Mark as pending' : 'Mark as completed'}
        </span>
      </label>

      {isEditing ? (
        <input
          className="edit-input"
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          maxLength={120}
          aria-label="Edit task"
          autoFocus
        />
      ) : (
        <span className="task-text">{task.text}</span>
      )}

      <div className="task-actions">
        {isEditing ? (
          <>
            <button type="button" onClick={saveEdit}>
              Save
            </button>
            <button type="button" className="ghost" onClick={cancelEdit}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <button type="button" className="ghost" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <button type="button" className="danger" onClick={() => onDelete(task.id)}>
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  );
}

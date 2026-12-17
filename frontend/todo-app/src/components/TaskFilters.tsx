import type { TaskFilter } from '../types';

interface TaskFiltersProps {
  value: TaskFilter;
  onChange: (filter: TaskFilter) => void;
}

const filters: { id: TaskFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'pending', label: 'Pending' },
  { id: 'completed', label: 'Completed' },
];

export default function TaskFilters({ value, onChange }: TaskFiltersProps) {
  return (
    <div className="filters" role="group" aria-label="Filter tasks">
      {filters.map((filter) => (
        <button
          key={filter.id}
          type="button"
          className={value === filter.id ? 'active' : ''}
          onClick={() => onChange(filter.id)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}

interface TaskSummaryProps {
  total: number;
  completed: number;
}

export default function TaskSummary({ total, completed }: TaskSummaryProps) {
  return (
    <div className="summary">
      <p>
        <strong>{total}</strong> {total === 1 ? 'task' : 'tasks'}
      </p>
      <p>
        <strong>{completed}</strong> completed
      </p>
    </div>
  );
}

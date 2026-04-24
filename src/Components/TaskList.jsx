import EmptyState from './EmptyState.jsx';
import TaskCard from './TaskCard.jsx';

export default function TaskList({ tasks, onEdit, onDelete }) {
  if (tasks.length === 0) {
    return <EmptyState />;
  }

  return (
    <section className="grid gap-5 lg:grid-cols-2">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </section>
  );
}

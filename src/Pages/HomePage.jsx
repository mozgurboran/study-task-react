import { useEffect, useMemo, useState } from 'react';
import Header from '../Components/Header.jsx';
import StatCard from '../Components/StatCard.jsx';
import TaskForm from '../Components/TaskForm.jsx';
import TaskList from '../Components/TaskList.jsx';
import { createTaskModel, TASK_STATUS } from '../Interfaces/taskModel.js';
import { getStoredTasks, saveStoredTasks } from '../utils/storage.js';

const emptyForm = {
  title: '',
  course: '',
  dueDate: '',
  priority: 'Orta',
  status: TASK_STATUS.TODO,
  description: '',
};

export default function HomePage() {
  const [tasks, setTasks] = useState(() => getStoredTasks());
  const [formData, setFormData] = useState(emptyForm);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Tümü');

  useEffect(() => {
    saveStoredTasks(tasks);
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const query = searchTerm.toLowerCase().trim();
      const matchesSearch =
        task.title.toLowerCase().includes(query) ||
        task.course.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query);
      const matchesStatus = statusFilter === 'Tümü' || task.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [tasks, searchTerm, statusFilter]);

  const completedCount = tasks.filter((task) => task.status === TASK_STATUS.DONE).length;
  const highPriorityCount = tasks.filter((task) => task.priority === 'Yüksek').length;

  function handleSubmit(event) {
    event.preventDefault();

    if (editingTaskId) {
      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === editingTaskId
            ? {
                ...task,
                ...formData,
                title: formData.title.trim(),
                course: formData.course.trim(),
                description: formData.description.trim(),
              }
            : task
        )
      );
      setEditingTaskId(null);
    } else {
      setTasks((currentTasks) => [createTaskModel(formData), ...currentTasks]);
    }

    setFormData(emptyForm);
  }

  function handleEdit(task) {
    setEditingTaskId(task.id);
    setFormData({
      title: task.title,
      course: task.course,
      dueDate: task.dueDate,
      priority: task.priority,
      status: task.status,
      description: task.description,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleDelete(taskId) {
    const shouldDelete = confirm('Bu görevi silmek istediğinize emin misiniz?');
    if (!shouldDelete) return;
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));

    if (editingTaskId === taskId) {
      setEditingTaskId(null);
      setFormData(emptyForm);
    }
  }

  function handleCancelEdit() {
    setEditingTaskId(null);
    setFormData(emptyForm);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-slate-50 to-white px-4 py-8 md:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <Header />

        <section className="grid gap-4 md:grid-cols-3">
          <StatCard label="Toplam Görev" value={tasks.length} />
          <StatCard label="Tamamlanan" value={completedCount} />
          <StatCard label="Yüksek Öncelik" value={highPriorityCount} />
        </section>

        <section className="grid gap-8 lg:grid-cols-[420px_1fr]">
          <TaskForm
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleSubmit}
            editingTaskId={editingTaskId}
            onCancelEdit={handleCancelEdit}
          />

          <div className="space-y-5">
            <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <div className="grid gap-4 md:grid-cols-[1fr_220px]">
                <label className="space-y-2">
                  <span className="text-sm font-semibold text-slate-700">Arama</span>
                  <input
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Başlık, ders veya açıklamada ara"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                  />
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-semibold text-slate-700">Durum Filtresi</span>
                  <select
                    value={statusFilter}
                    onChange={(event) => setStatusFilter(event.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                  >
                    <option value="Tümü">Tümü</option>
                    {Object.values(TASK_STATUS).map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <TaskList tasks={filteredTasks} onEdit={handleEdit} onDelete={handleDelete} />
          </div>
        </section>
      </div>
    </main>
  );
}

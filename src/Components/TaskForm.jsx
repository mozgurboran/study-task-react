import { PRIORITY_LEVELS, TASK_STATUS } from '../Interfaces/taskModel.js';

const initialFormState = {
  title: '',
  course: '',
  dueDate: '',
  priority: 'Orta',
  status: TASK_STATUS.TODO,
  description: '',
};

export default function TaskForm({ formData, setFormData, onSubmit, editingTaskId, onCancelEdit }) {
  const data = formData ?? initialFormState;

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-950">{editingTaskId ? 'Görevi Güncelle' : 'Yeni Görev Ekle'}</h2>
          <p className="mt-1 text-sm text-slate-500">Form alanları React state ile yönetilir.</p>
        </div>
        {editingTaskId && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
          >
            Vazgeç
          </button>
        )}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Görev Başlığı</span>
          <input
            name="title"
            value={data.title}
            onChange={handleChange}
            placeholder="Örn: JavaScript proje raporu"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
            required
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Ders / Kategori</span>
          <input
            name="course"
            value={data.course}
            onChange={handleChange}
            placeholder="Örn: Web Geliştirme"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
            required
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Teslim Tarihi</span>
          <input
            type="date"
            name="dueDate"
            value={data.dueDate}
            onChange={handleChange}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
            required
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Öncelik</span>
          <select
            name="priority"
            value={data.priority}
            onChange={handleChange}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
          >
            {PRIORITY_LEVELS.map((priority) => (
              <option key={priority} value={priority}>{priority}</option>
            ))}
          </select>
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-semibold text-slate-700">Durum</span>
          <select
            name="status"
            value={data.status}
            onChange={handleChange}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
          >
            {Object.values(TASK_STATUS).map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-semibold text-slate-700">Açıklama</span>
          <textarea
            name="description"
            value={data.description}
            onChange={handleChange}
            rows="4"
            placeholder="Görevle ilgili kısa not yazın."
            className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-6 w-full rounded-2xl bg-indigo-600 px-5 py-3 font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
      >
        {editingTaskId ? 'Güncelle' : 'Ekle'}
      </button>
    </form>
  );
}

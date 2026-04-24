const priorityClasses = {
  Düşük: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
  Orta: 'bg-amber-50 text-amber-700 ring-amber-100',
  Yüksek: 'bg-rose-50 text-rose-700 ring-rose-100',
};

export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <article className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-indigo-600">{task.course}</p>
          <h3 className="mt-1 text-xl font-bold text-slate-950">{task.title}</h3>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-bold ring-1 ${priorityClasses[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      <p className="mt-4 min-h-12 text-sm leading-6 text-slate-600">
        {task.description || 'Açıklama girilmedi.'}
      </p>

      <div className="mt-5 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
        <div className="rounded-2xl bg-slate-50 p-3">
          <span className="block text-xs font-semibold uppercase text-slate-400">Durum</span>
          <strong className="mt-1 block text-slate-800">{task.status}</strong>
        </div>
        <div className="rounded-2xl bg-slate-50 p-3">
          <span className="block text-xs font-semibold uppercase text-slate-400">Teslim</span>
          <strong className="mt-1 block text-slate-800">{task.dueDate}</strong>
        </div>
      </div>

      <div className="mt-5 flex gap-3">
        <button
          onClick={() => onEdit(task)}
          className="flex-1 rounded-2xl bg-slate-900 px-4 py-2 text-sm font-bold text-white transition hover:bg-slate-700"
        >
          Güncelle
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="flex-1 rounded-2xl bg-rose-50 px-4 py-2 text-sm font-bold text-rose-700 ring-1 ring-rose-100 transition hover:bg-rose-100"
        >
          Sil
        </button>
      </div>
    </article>
  );
}

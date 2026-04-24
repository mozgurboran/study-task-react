export default function Header() {
  return (
    <header className="rounded-3xl bg-white/80 p-6 shadow-sm ring-1 ring-indigo-100 backdrop-blur">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">React + Tailwind CRUD Projesi</p>
      <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-950 md:text-4xl">StudyTask</h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            Ders, ödev ve proje görevlerini ekleyip listeleyebileceğin, güncelleyebileceğin ve silebileceğin modern frontend uygulaması.
          </p>
        </div>
        <span className="w-fit rounded-full bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 ring-1 ring-indigo-100">
          localStorage destekli
        </span>
      </div>
    </header>
  );
}

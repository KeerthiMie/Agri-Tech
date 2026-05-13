const modules = ['Soil Health', 'Irrigation Planner', 'Pest Management']

function ModulesSection() {
  return (
    <section id="modules" className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-semibold text-slate-800 sm:text-xl">Modules</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {modules.map((module) => (
          <span
            key={module}
            className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 sm:text-sm"
          >
            {module}
          </span>
        ))}
      </div>
    </section>
  )
}

export default ModulesSection

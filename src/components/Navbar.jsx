function IconButton({ children, label }) {
  return (
    <button
      type="button"
      className="rounded-full bg-white p-2 text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:text-emerald-700"
      aria-label={label}
    >
      {children}
    </button>
  )
}

function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-emerald-700/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <p className="text-xl font-bold tracking-wide text-white">AgriTech</p>
        <div className="flex items-center gap-2 sm:gap-3">
          <IconButton label="Search">
            <span aria-hidden="true">🔍</span>
          </IconButton>
          <IconButton label="Notifications">
            <span aria-hidden="true">🔔</span>
          </IconButton>
          <IconButton label="Settings">
            <span aria-hidden="true">⚙️</span>
          </IconButton>
        </div>
      </div>
    </header>
  )
}

export default Navbar

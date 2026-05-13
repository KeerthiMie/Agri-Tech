function CalendarSection() {
  return (
    <section id="calendar" className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-semibold text-slate-800 sm:text-xl">Calendar</h2>
      <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
        <p className="text-sm font-semibold text-emerald-800">
          Upcoming Task: Field irrigation on Friday at 6:00 AM.
        </p>
      </div>
    </section>
  )
}

export default CalendarSection

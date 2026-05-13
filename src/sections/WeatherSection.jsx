function WeatherSection() {
  return (
    <section id="weather" className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-semibold text-slate-800 sm:text-xl">Weather Forecast</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 p-4">
          <p className="text-sm text-slate-500">Current Temperature</p>
          <p className="mt-1 text-2xl font-bold text-slate-800">29°C</p>
        </div>
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
          <p className="text-sm text-blue-700">Rain Alert</p>
          <p className="mt-1 text-sm font-semibold text-blue-900">
            Moderate rain expected this evening. Delay pesticide spraying.
          </p>
        </div>
      </div>
    </section>
  )
}

export default WeatherSection

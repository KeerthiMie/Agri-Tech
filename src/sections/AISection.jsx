function AISection() {
  return (
    <section id="ai-scanner" className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-semibold text-slate-800 sm:text-xl">AI Scanner</h2>
      <p className="mt-2 text-sm text-slate-600">
        Upload a crop image to get instant diagnosis support.
      </p>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
        <label className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700">
          Upload Image
          <input type="file" className="hidden" accept="image/*" />
        </label>
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Leaf Blight detected. Recommended pesticide: Copper Fungicide.
        </div>
      </div>
    </section>
  )
}

export default AISection

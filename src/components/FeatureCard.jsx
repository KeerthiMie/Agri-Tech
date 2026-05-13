function FeatureCard({ feature }) {
  return (
    <a
      href={`#${feature.id}`}
      className="group rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
    >
      <div className="text-2xl transition group-hover:scale-110">{feature.icon}</div>
      <h3 className="mt-3 text-sm font-semibold text-slate-800 sm:text-base">
        {feature.title}
      </h3>
    </a>
  )
}

export default FeatureCard

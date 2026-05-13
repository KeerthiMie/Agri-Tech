const prices = [
  { crop: 'Rice', price: '₹2,400 / quintal' },
  { crop: 'Wheat', price: '₹2,150 / quintal' },
  { crop: 'Cotton', price: '₹7,100 / quintal' },
]

function MarketSection() {
  return (
    <section id="market" className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-semibold text-slate-800 sm:text-xl">Market Prices</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-slate-600">
              <th className="px-3 py-2 font-semibold">Crop</th>
              <th className="px-3 py-2 font-semibold">Current Price</th>
            </tr>
          </thead>
          <tbody>
            {prices.map((row) => (
              <tr key={row.crop} className="border-b border-slate-100">
                <td className="px-3 py-2 font-medium text-slate-800">{row.crop}</td>
                <td className="px-3 py-2 text-slate-600">{row.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default MarketSection

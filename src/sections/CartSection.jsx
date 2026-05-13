const products = [
  { name: 'Organic Fertilizer', qty: '1 bag' },
  { name: 'Copper Fungicide', qty: '2 bottles' },
  { name: 'Hybrid Maize Seeds', qty: '5 kg' },
]

function CartSection() {
  return (
    <section id="cart" className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-semibold text-slate-800 sm:text-xl">Cart</h2>
      <div className="mt-4 space-y-3">
        {products.map((product) => (
          <div
            key={product.name}
            className="flex items-center justify-between rounded-lg border border-slate-200 p-3"
          >
            <p className="text-sm font-medium text-slate-800">{product.name}</p>
            <p className="text-sm text-slate-500">{product.qty}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CartSection

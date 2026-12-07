import ProductGrid from './features/products/ProductGrid.jsx'

function App() {
  return (
    <div className="min-h-screen bg-amber-50">
      <header className="border-b border-amber-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5">
          <p className="text-sm font-semibold uppercase tracking-widest text-green-700">
            Isoko · Rwanda
          </p>
          <h1 className="mt-1 text-2xl font-bold text-gray-900">
            Fresh picks for your market
          </h1>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        <ProductGrid />
      </main>
    </div>
  )
}

export default App
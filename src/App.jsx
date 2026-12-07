import ProductGrid from './features/products/ProductGrid.jsx'
import CartBadge from './features/cart/CartBadge.jsx'
import CartDrawer from './features/cart/CartDrawer.jsx'

function App() {
  return (
    <div className="min-h-screen bg-amber-50">
      <header className="border-b border-amber-200 bg-white">
       <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
  <div>
    <p className="text-sm font-semibold uppercase tracking-widest text-green-700">
      Isoko · Rwanda
    </p>
    <h1 className="mt-1 text-2xl font-bold text-gray-900">
      Fresh picks for your market
    </h1>
  </div>

  <CartBadge />
</div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        <ProductGrid />
      </main>
      <CartDrawer />
    </div>
  )
}

export default App
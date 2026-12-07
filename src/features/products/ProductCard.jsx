const USD_TO_RWF = 1300

const formatPrice = (usdPrice) =>
  new Intl.NumberFormat('en-RW', {
    style: 'currency',
    currency: 'RWF',
    maximumFractionDigits: 0,
  }).format(usdPrice * USD_TO_RWF)

export default function ProductCard({ product }) {
  return (
    <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-48 w-full object-cover"
      />

      <div className="space-y-3 p-4">
        <h2 className="font-semibold text-gray-900">{product.title}</h2>
        <p className="text-sm text-gray-600">{formatPrice(product.price)}</p>

        <button
          type="button"
          disabled={product.stock === 0}
          className="w-full rounded-lg bg-green-700 px-4 py-2 font-medium text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          {product.stock === 0 ? 'Out of stock' : 'Add to cart'}
        </button>
      </div>
    </article>
  )
}
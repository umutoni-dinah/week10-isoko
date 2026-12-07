import { useDispatch } from 'react-redux'
import { itemRemoved, quantityChanged } from './cartSlice.js'

const formatRwf = (usdAmount) =>
  new Intl.NumberFormat('en-RW', {
    style: 'currency',
    currency: 'RWF',
    maximumFractionDigits: 0,
  }).format(usdAmount * 1300)

export default function CartItem({ item }) {
  const dispatch = useDispatch()

  return (
    <article className="flex gap-4 border-b border-gray-200 py-4">
      <img
        src={item.thumbnail}
        alt=""
        className="h-20 w-20 rounded-lg object-cover"
      />

      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-gray-900">{item.title}</h3>
        <p className="mt-1 text-sm text-gray-600">
          {formatRwf(item.price)} each
        </p>

        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              dispatch(quantityChanged({ id: item.id, qty: item.qty - 1 }))
            }
            aria-label={`Decrease ${item.title} quantity`}
            className="rounded border border-gray-300 px-2 py-1"
          >
            −
          </button>

          <span aria-live="polite">{item.qty}</span>

          <button
            type="button"
            onClick={() =>
              dispatch(quantityChanged({ id: item.id, qty: item.qty + 1 }))
            }
            disabled={item.qty >= item.stock}
            aria-label={`Increase ${item.title} quantity`}
            className="rounded border border-gray-300 px-2 py-1 disabled:cursor-not-allowed disabled:opacity-40"
          >
            +
          </button>

          <button
            type="button"
            onClick={() => dispatch(itemRemoved(item.id))}
            className="ml-auto text-sm font-medium text-red-700 hover:text-red-900"
          >
            Remove
          </button>
        </div>
      </div>

      <p className="shrink-0 font-semibold text-gray-900">
        {formatRwf(item.price * item.qty)}
      </p>
    </article>
  )
}
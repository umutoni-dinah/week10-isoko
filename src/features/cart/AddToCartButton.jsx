import { useDispatch } from 'react-redux'
import { itemAdded } from './cartSlice.js'

export default function AddToCartButton({ product }) {
  const dispatch = useDispatch()

  return (
    <button
      type="button"
      onClick={() => dispatch(itemAdded(product))}
      disabled={product.stock === 0}
      className="w-full rounded-lg bg-green-700 px-4 py-2 font-medium text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-gray-400"
    >
      {product.stock === 0 ? 'Out of stock' : 'Add to cart'}
    </button>
  )
}
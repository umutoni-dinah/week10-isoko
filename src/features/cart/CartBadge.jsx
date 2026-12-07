import { useDispatch, useSelector } from 'react-redux'
import { selectCartCount } from './cartSlice.js'
import { cartOpened } from '../ui/uiSlice.js'

export default function CartBadge() {
  const dispatch = useDispatch()
  const count = useSelector(selectCartCount)

  return (
    <button
      type="button"
      onClick={() => dispatch(cartOpened())}
      aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`}
      className="rounded-lg border border-green-700 px-4 py-2 font-semibold text-green-800 hover:bg-green-50"
    >
      Cart <span aria-hidden="true">({count})</span>
    </button>
  )
}
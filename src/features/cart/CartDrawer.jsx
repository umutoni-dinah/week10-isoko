import { useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CartItem from './CartItem.jsx'
import CartSummary from './CartSummary.jsx'
import { selectCartItems } from './cartSlice.js'
import { cartClosed } from '../ui/uiSlice.js'

export default function CartDrawer() {
  const dispatch = useDispatch()
  const isOpen = useSelector((state) => state.ui.cartOpen)
  const items = useSelector(selectCartItems)
  const panelRef = useRef(null)
  const returnFocusRef = useRef(null)

  useEffect(() => {
    if (!isOpen) {
      returnFocusRef.current?.focus()
      return
    }

    returnFocusRef.current = document.activeElement
    panelRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        dispatch(cartClosed())
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, dispatch])

  if (!isOpen) return null

  return (
    <>
      <button
        type="button"
        aria-label="Close cart"
        onClick={() => dispatch(cartClosed())}
        className="fixed inset-0 z-40 bg-black/40"
      />

      <section
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        tabIndex={-1}
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-xl outline-none"
      >
        <header className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <h2 id="cart-title" className="text-xl font-bold text-gray-900">
            Your cart
          </h2>
          <button
            type="button"
            onClick={() => dispatch(cartClosed())}
            aria-label="Close cart"
            className="rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-green-700"
          >
            ✕
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
            <p className="text-lg font-semibold text-gray-900">
              Your cart is waiting for something good.
            </p>
            <button
              type="button"
              onClick={() => dispatch(cartClosed())}
              className="rounded-lg bg-green-700 px-4 py-2 font-medium text-white hover:bg-green-800"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
            <div className="space-y-4 border-t border-gray-200 p-5">
              <CartSummary />
            </div>
          </>
        )}
      </section>
    </>
  )
}
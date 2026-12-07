import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  cartCleared,
  couponRemoved,
  couponSubmitted,
  selectDeliveryFee,
  selectDiscount,
  selectSubtotal,
  selectTotal,
} from './cartSlice.js'

const formatRwf = (usdAmount) =>
  new Intl.NumberFormat('en-RW', {
    style: 'currency',
    currency: 'RWF',
    maximumFractionDigits: 0,
  }).format(usdAmount * 1300)

export default function CartSummary() {
  const dispatch = useDispatch()
  const [couponCode, setCouponCode] = useState('')
  const coupon = useSelector((state) => state.cart.coupon)
  const couponError = useSelector((state) => state.cart.couponError)
  const subtotal = useSelector(selectSubtotal)
  const discount = useSelector(selectDiscount)
  const delivery = useSelector(selectDeliveryFee)
  const total = useSelector(selectTotal)

  function handleSubmit(event) {
    event.preventDefault()
    dispatch(couponSubmitted(couponCode))
  }

  return (
    <section className="space-y-4 border-t border-gray-200 pt-4">
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between">
          <dt>Subtotal</dt>
          <dd>{formatRwf(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>Discount</dt>
          <dd>−{formatRwf(discount)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>Delivery</dt>
          <dd>{delivery === 0 ? 'Free' : formatRwf(delivery)}</dd>
        </div>
        <div className="flex justify-between border-t border-gray-200 pt-3 text-base font-bold">
          <dt>Total</dt>
          <dd>{formatRwf(total)}</dd>
        </div>
      </dl>

      <form onSubmit={handleSubmit} className="space-y-2">
        <label htmlFor="coupon-code" className="block text-sm font-medium">
          Coupon code
        </label>
        <div className="flex gap-2">
          <input
            id="coupon-code"
            value={couponCode}
            onChange={(event) => setCouponCode(event.target.value)}
            placeholder="Try MURAKOZE10"
            className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2"
          />
          <button
            type="submit"
            className="rounded-lg bg-gray-900 px-4 py-2 font-medium text-white"
          >
            Apply
          </button>
        </div>
        {couponError && (
          <p role="alert" className="text-sm text-red-700">
            {couponError}
          </p>
        )}
        {coupon && (
          <p className="flex items-center justify-between text-sm text-green-800">
            <span>Applied: {coupon}</span>
            <button
              type="button"
              onClick={() => dispatch(couponRemoved())}
              className="underline"
            >
              Remove coupon
            </button>
          </p>
        )}
      </form>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => dispatch(cartCleared())}
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2 font-medium"
        >
          Clear cart
        </button>
        <button
          type="button"
          className="flex-1 rounded-lg bg-green-700 px-4 py-2 font-medium text-white hover:bg-green-800"
        >
          Checkout
        </button>
      </div>
    </section>
  )
}
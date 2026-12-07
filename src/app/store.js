import { configureStore } from '@reduxjs/toolkit'
import cartReducer from '../features/cart/cartSlice.js'
import uiReducer from '../features/ui/uiSlice.js'

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('isoko-cart')) ?? undefined
  } catch {
    return undefined
  }
}

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    ui: uiReducer,
  },
  preloadedState: {
    cart: loadCart(),
  },
})

store.subscribe(() => {
  localStorage.setItem('isoko-cart', JSON.stringify(store.getState().cart))
})
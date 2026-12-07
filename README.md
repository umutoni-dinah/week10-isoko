# Isoko — Redux Shopping Cart

A small online market for Rwandan products, built during Week 10, Workshop 1. Product data comes from DummyJSON, and Redux Toolkit manages the shopping cart.

## Features

- Grocery products loaded with TanStack Query, with loading and error states
- Product prices displayed in Rwandan francs (RWF)
- Cart managed with Redux Toolkit
- Add products, change quantities, remove items, and clear the cart
- Quantity limits based on product stock
- Coupon codes: `MURAKOZE10` (10% off) and `ISOKO20` (20% off)
- Cart totals for subtotal, discount, delivery, and total
- Slide-over cart drawer with Escape and overlay close actions
- Cart saved to local storage and restored after refresh
- Redux actions available in Redux DevTools

## State management

Products are server state, so the app fetches them from DummyJSON with TanStack Query. Query manages the request, loading and error states, and caching, keeping product data out of Redux.

The cart is client state: shoppers change it through actions such as adding items, changing quantities, and applying coupons. Redux Toolkit manages that shared state and derives the cart totals with selectors. The cart is saved to local storage so it survives a refresh; the UI state is not persisted, so the drawer starts closed.

## Currency and delivery

DummyJSON returns product prices in USD. This demo displays them in RWF using a fixed exchange rate of **1 USD = 1,300 RWF**. The rate is for demonstration and is not live.

Delivery costs **$3** when the subtotal is below **$50**. Delivery is free when the subtotal is $50 or more. Coupon discounts are calculated to cents before amounts are displayed in RWF.

Example for one Apple at $1.99 with `ISOKO20`:

- Subtotal: $1.99 = RF 2,587
- Discount: $0.40 = RF 520
- Delivery: $3.00 = RF 3,900
- Total: $4.59 = RF 5,967

## Technology

- React 19
- Vite
- Tailwind CSS v4
- Redux Toolkit and React Redux
- TanStack Query
- Axios

## Getting started

From the project directory, install dependencies and start the development server:

```bash
npm install
npm run dev
```

Vite will print the local address to open in your browser.

## Available scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

## Redux DevTools session

After exporting the workshop action history from Redux DevTools, save the file in the project root as:

```text
devtools-session.json
```

## Project structure

```text
src/
  api/
    products.js
  app/
    store.js
  features/
    cart/
      AddToCartButton.jsx
      CartBadge.jsx
      CartDrawer.jsx
      CartItem.jsx
      CartSummary.jsx
      cartSlice.js
    products/
      ProductCard.jsx
      ProductGrid.jsx
      useProducts.js
    ui/
      uiSlice.js
  App.jsx
  index.css
  main.jsx
``
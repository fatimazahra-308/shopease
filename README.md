# 🛒 ShopEase — React E-Commerce Storefront

An accessible, responsive e-commerce storefront built with React. Browse 20+
products fetched from a REST API, search instantly, and manage a cart whose
state is shared across the app via the Context API.

> **Stack:** React · React Router · Context API · Tailwind CSS · Fake Store REST API · Vite

## Features
- **REST API integration** — products loaded from `fakestoreapi.com`, with a graceful fallback if the API is unreachable (loading / empty states handled)
- **Global cart** — add, update quantity, remove, and clear; state managed with `useReducer` + Context API and a live item-count badge
- **Instant client-side search** across product titles and categories
- **Accessible** — semantic HTML, `aria-label`s on actions, visible keyboard focus rings, labelled inputs, lazy-loaded images
- **Responsive** grid (2 → 3 → 4 columns) and routing (`/` and `/cart`) with React Router

## Run it
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
```

## Structure
```
src/
├── context/CartContext.jsx   # cart state (useReducer + Context API)
├── components/Navbar, ProductCard
├── pages/Home (fetch + search), Cart
└── App.jsx                   # routes
```

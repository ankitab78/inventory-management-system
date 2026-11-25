# TITLE:
# 📦 Inventory Management System

A responsive Inventory Management System built with React (Vite). Tracks products, stock levels, and low-stock alerts — runs entirely in the browser using `localStorage` as a mock database (no backend required).

---

## ✨ Features

1. **Dashboard Summary** — total products, units, inventory value, low-stock count.
2. **Add / Edit / Delete Products** — full CRUD with a shared, validated form.
3. **Stock Tracking** — quantity, price, and computed inventory value per product.
4. **Low-Stock Alerts** — flags products at or below a 10-unit threshold (Dashboard, Products list, Reports).
5. **Search & Category Filtering** — filter by name, SKU, or category.
6. **Reports** — low-stock report + inventory value by category.
7. **Form Validation** — required fields, numeric checks, unique SKU, inline errors.
8. **Loading / Empty / Error States** on every data-driven view.
9. **Error Boundary** — a page crash won't take down the whole app.
10. **Fully Responsive** — mobile, tablet, desktop (Flexbox/Grid, stacked table on mobile).
11. **Login / Logout (simulated JWT auth)** — all pages except `/login` require sign-in. Duplicate login for the same active session is blocked. Auth is client-side only — see note below.

---

## 🛠️ Tech Stack

- React 18 — arrow-function components + Hooks only (`ErrorBoundary` is the one required class component)
- React Router v6
- Vite
- Plain CSS3 (Flexbox/Grid, no UI library)
- `localStorage` as a mock database

---

## 🚀 Setup

```bash
npm install
npm run dev
```

Other commands: `npm run build`, `npm run preview`.

---

## 🌐 Deployment

**Vercel / Netlify** — push to GitHub, import the repo on either platform, deploy. `vercel.json` / `netlify.toml` are already configured for client-side routing.

**GitHub Pages** — set `base: '/your-repo-name/'` in `vite.config.js`, then run `npm run deploy`.

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

---

## 🔐 Auth Note

Login is simulated — token creation happens entirely client-side with no real backend, so it demonstrates the JWT *mechanics* but isn't cryptographically secure. Don't use this pattern, or a public deployment of this project, for real credentials or sensitive data.

---

## 🎤 Interview Explanation

**What it does:** A browser-based inventory tracker — add products, watch stock levels, search/filter, get low-stock warnings, all without a backend.

**Why this stack:** Hooks-only React for concise state/effects; Vite over CRA for fast dev builds; Context API over Redux since the shared state (one product list + derived stats) doesn't need Redux's ceremony; plain CSS to keep the bundle small and traceable; `localStorage` to simulate persistence with zero setup.

**Key Hooks used:**
- `useState` — local UI state (e.g. search term)
- `useEffect` — side effects like loading data on mount, syncing the edit form to a changing route param
- `useContext` (via `useInventory`/`useAuth`) — shared state without prop-drilling
- `useMemo` — derived values (filtered lists, low-stock list, totals) recomputed only when their inputs change
- `useCallback` — stable function references for context values (`addProduct`, `login`, etc.)

**The hard problem solved:** Keeping stock quantity and low-stock alerts in sync across unrelated pages. Solved by making `InventoryContext` the single source of truth — every page reads the same `products` state, and the low-stock list is a `useMemo` derived value, never stored separately, so it can't drift out of sync.

**Data flow:** Context flows product/auth data down to any page via custom hooks. Local, page-specific data still uses classic props-down / callback-up (e.g. `Products.jsx` passes `onDeleteRequest` into `ProductCard`, which lifts the delete decision back to its parent).

**Likely interview Q&A:**
1. *Why Context over Redux?* — the state is small (one list + derived stats) and shared across only a few pages; Redux would add boilerplate this app doesn't need.
2. *How does the low-stock alert stay accurate?* — it's `useMemo`-derived from the same `products` array as everything else, so it's recalculated automatically on every change.
3. *Why is `ErrorBoundary` a class component?* — React has no Hook equivalent for `componentDidCatch`/`getDerivedStateFromError` yet.
4. *Where does form validation live?* — `utils/validators.js`, decoupled from components so Add and Edit share identical rules with no duplication.
5. *What happens if `localStorage` is corrupted?* — the load effect catches the error, sets an `error` state, and every page renders an error banner instead of crashing.
# Recipe Pro (Frontend-only Mode)

This app runs entirely in the browser with no backend/API calls. All data is sourced from mock datasets and stored in the browser's localStorage for persistence.

## Key Points

- No network requests to a backend are made.
- Environment variables like `REACT_APP_API_BASE` are not required. Missing feature flags are handled with safe defaults.
- Data persists locally via `localStorage` using versioned keys (prefix `recipepro:<version>:`).

## Data Layer

- Mock data lives in `src/data/mockData.js` (demo user, ingredients, 12 recipes with fields id, title, description, cuisine, dietary, cooking_time, instructions, image_url, nutrition, and flags).
- Client-side stores live in `src/store/`:
  - `recipesStore.js` — hydrates recipes from mock data/localStorage.
  - `savedStore.js` — manages saved recipes with optional per-recipe notes.
  - `shoppingListStore.js` — CRUD shopping lists, toggle item purchase.
  - `mealPlanStore.js` — week view meal plan entries grouped by day.
  - `userStore.js` — simple local profile stub (name/email).
- Utilities:
  - `src/utils/storage.js` — safe JSON load/save helpers.
  - `src/utils/debounce.js` — input debouncing for search.
  - `src/utils/dates.js` — week/date helpers for meal plans.
  - `src/utils/flags.js` — feature flags with safe defaults; analytics/email stubs.

## Routing

Routes are defined in `src/App.js` using `react-router-dom`:
- `/` — Home (featured/trending)
- `/recipes` — Recipes list (search/filter/sort)
- `/recipes/:id` — Recipe detail (save, info)
- `/saved` — Saved recipes with notes
- `/shopping-lists` — Shopping lists CRUD and item toggle
- `/meal-plans` — Week view with add/remove entries
- `/settings` — Reset local data and update profile

## Running Locally

- `npm start` — opens http://localhost:3000
- `npm run build` — production build

No backend or database is required. All data stays in your browser.

## Persistence

Stores write to `localStorage` on change. You can reset all local data from the Settings page (or by clearing the `recipepro:` keys).

## Feature Flags

Optionally set `REACT_APP_FEATURE_FLAGS` to a JSON string at build time. If omitted or invalid, safe defaults are used. Example:

```
REACT_APP_FEATURE_FLAGS='{"enableNotes":true,"enableNutrition":true}'
```

## Error Boundaries and Skeletons

The app includes a global error boundary for resilience and simple loading skeletons for a smoother UX.

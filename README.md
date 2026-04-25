# EgyTour

EgyTour was refactored from a static tourism template into a production-style React application focused on Egypt travel discovery.

## What changed

- Replaced template-style static content with structured dynamic collections for `places`, `restaurants`, and `hotels`
- Added a centralized API layer in `src/services/api.js`
- Implemented `PlacesContext`, `AuthContext`, and `FavoritesContext`
- Added custom hooks: `usePlaces`, `useAuth`, and `useFavorites`
- Introduced React Router pages for home, details, favorites, login, and about
- Added search by name plus filters for location and category
- Persisted favorites and auth state in `localStorage`
- Added loading states, error states, responsive UI, and user feedback banners
- Added lazy-loaded pages, `React.memo`, and deferred search updates for better rendering performance
- Included a simple map view using OpenStreetMap embeds on detail pages

## Stack

- React 18
- Vite
- React Router DOM
- Context API
- json-server

## Project structure

```text
src/
  components/
  context/
  hooks/
  pages/
  services/
  utils/
public/
  images/
  mock/
db.json
```

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the mock API:

```bash
npm run api
```

3. Start the React app:

```bash
npm run dev
```

The app expects `json-server` at `http://localhost:3001`. If the API is not running, read requests fall back to `public/mock/db.json` so the UI still works during frontend-only development.

## Available routes

- `/` Home with featured content, search, and filters
- `/place/:id` Unified details page for attractions, restaurants, and hotels
- `/favorites` Protected saved-items page
- `/login` Local auth page
- `/about` Refactor summary and product story

## API endpoints

When `json-server` is running:

- `GET /places`
- `GET /restaurants`
- `GET /hotels`
- `GET /places/:id`
- `GET /restaurants/:id`
- `GET /hotels/:id`
- `POST/PATCH/DELETE` are scaffolded in `src/services/api.js`

## Notes

- Favorites are stored per signed-in user in `localStorage`
- Authentication is intentionally simple for demo and prototype flows
- Existing project imagery was preserved and reused through `public/images`

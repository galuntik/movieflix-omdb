# OMDb Diploma Project

React + TypeScript diploma app for searching movies through the OMDb API.

## Stack

- React 19 + TypeScript
- Redux Toolkit and RTK Query
- React Router with parameterized route `movies/:id`
- Vite
- Vitest + React Testing Library

## Features

- Movie search by title
- Pagination
- Filters by year and type: movie, series, episode, game
- Movie details page
- Public browsing without authorization
- Mock authorization for personal favorites
- Favorites module in Redux
- Redux logic is centralized in `src/store/modules`
- Typed props, typed store, reusable interfaces, helpers, selectors
- API success and error handling through RTK Query response transforms

## Run

1. Create `.env` from `.env.example`.
2. Put your OMDb key into `VITE_OMDB_API_KEY`.
3. Install dependencies and start the app:

```bash
npm install
npm run dev
```

## Project Structure

```text
src/
  app/          App routes
  components/   Reusable view components
  helpers/      Small reusable functions
  pages/        Route pages
  store/        Typed Redux store, hooks, and domain modules
  styles/       Global styles
  test/         Test setup
  types/        Shared TypeScript interfaces
```

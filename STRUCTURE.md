# Project Structure

## Backend (src/)

```
src/
├── index.ts                    # Express app setup, server initialization
├── controllers/
│   ├── MovieController.ts      # CRUD logic for movies
│   └── MovieController.test.ts # 10 unit tests
├── routes/
│   └── movies.ts              # REST API endpoints
└── models/
    └── Movie.ts               # TypeScript interfaces & DTOs
```

### Key Files

**src/index.ts**
- Express app initialization
- Middleware setup (CORS, JSON)
- Route registration
- Server listening on port 3000

**src/controllers/MovieController.ts**
- `getAllMovies()` - Returns all movies
- `getMovieById(id)` - Fetch one movie
- `createMovie(data)` - Add new movie
- `updateMovie(id, data)` - Modify movie
- `deleteMovie(id)` - Remove movie

**src/routes/movies.ts**
- GET /api/movies
- GET /api/movies/:id
- POST /api/movies
- PUT /api/movies/:id
- DELETE /api/movies/:id

## Frontend (frontend/src/)

```
frontend/
├── index.html                 # HTML entry point
├── vite.config.ts            # Vite configuration
├── tsconfig.json             # TypeScript config
├── package.json              # Frontend dependencies
└── src/
    ├── main.tsx              # React entry point
    ├── api/
    │   └── movieApi.ts       # API client functions
    ├── components/
    │   ├── App.tsx           # Main app component
    │   ├── MovieForm.tsx     # Add movie form
    │   └── MovieList.tsx     # Movies grid display
    └── styles/
        ├── index.css         # Global styles
        ├── App.css           # App layout & buttons
        ├── MovieForm.css     # Form styling
        └── MovieList.css     # Movie cards styling
```

### Key Files

**src/api/movieApi.ts**
- `getAllMovies()` - Fetch all movies
- `getMovieById(id)` - Get single movie
- `createMovie(data)` - POST new movie
- `updateMovie(id, data)` - PUT update
- `deleteMovie(id)` - DELETE movie

**src/components/App.tsx**
- Main app logic
- State management (movies, loading, error)
- Movie CRUD handlers
- Layout with header and main content

**src/components/MovieForm.tsx**
- Controlled form inputs
- Form validation
- Genre input (comma-separated)
- Submit handler

**src/components/MovieList.tsx**
- Responsive grid layout
- Movie cards with details
- Delete button with confirmation
- Genre tags display

## Configuration Files

**Backend**
- `package.json` - Dependencies & scripts
- `tsconfig.json` - TypeScript compilation settings
- `jest.config.ts` - Jest test runner config

**Frontend**
- `package.json` - Vite, React, TypeScript deps
- `tsconfig.json` - React + Vite TypeScript config
- `vite.config.ts` - Dev server & API proxy

## Scripts

**Backend** (root)
```bash
npm run build      # Compile TypeScript → dist/
npm run dev        # Start dev server with ts-node
npm run test       # Run Jest tests
npm start          # Run compiled dist/index.js
```

**Frontend** (frontend/)
```bash
npm run dev        # Start Vite dev server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

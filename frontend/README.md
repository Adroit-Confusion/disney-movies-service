# Disney Movies Service - Frontend

A React + TypeScript + Vite frontend for the Disney Movies REST API.

## Features

- List all movies from the API
- Add new movies with form validation
- Delete movies with confirmation
- Real-time state management with React hooks
- Responsive grid layout
- Beautiful gradient UI

## Getting Started

### Development

```bash
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173` with API proxy to `http://localhost:3000`.

### Building

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── api/             # API client and types
├── components/      # React components
│   ├── App.tsx      # Main app component
│   ├── MovieForm.tsx # Add movie form
│   └── MovieList.tsx # Movies display grid
└── styles/          # CSS stylesheets
```

## API Integration

The frontend communicates with the backend API at `http://localhost:3000/api/movies`:

- `GET /api/movies` - Fetch all movies
- `POST /api/movies` - Create a new movie
- `DELETE /api/movies/:id` - Delete a movie
- `PUT /api/movies/:id` - Update a movie (supported)

## Development Prerequisites

- Node.js 16+
- Backend API running on port 3000

## Technologies

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Styling with gradient backgrounds

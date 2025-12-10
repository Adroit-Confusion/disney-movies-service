# Disney Movies Service

A full-stack REST API application for managing Disney movies built with TypeScript, Express, React, and Vite.

## 📦 Project Structure

```
disney-movies-service/
├── src/                    # Backend - Express.js API
│   ├── controllers/        # Request handlers (MovieController)
│   ├── routes/            # Route definitions (/api/movies)
│   ├── models/            # TypeScript interfaces (Movie, DTOs)
│   └── index.ts           # Express application entry point
├── frontend/              # Frontend - React + Vite
│   ├── src/
│   │   ├── api/           # API client (movieApi)
│   │   ├── components/    # React components (App, MovieForm, MovieList)
│   │   └── styles/        # CSS stylesheets
│   ├── index.html
│   ├── vite.config.ts
│   └── package.json
├── package.json           # Backend dependencies
├── tsconfig.json          # Backend TypeScript config
├── jest.config.js         # Jest testing configuration
└── README.md             # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+
- npm

### Backend Setup

```bash
# Install dependencies
npm install

# Development - starts on http://localhost:3000
npm run dev

# Build
npm run build

# Run production build
npm start

# Run tests (10 passing tests)
npm test
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Development - starts on http://localhost:5173
npm run dev

# Build
npm run build
```

### Running Both Services Together

**Terminal 1 - Backend:**
```bash
npm run dev
# API running at http://localhost:3000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# UI running at http://localhost:5173
```

Visit `http://localhost:5173` in your browser to see the application.

## 📋 API Endpoints

All endpoints are prefixed with `/api/movies`:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get all movies |
| GET | `/:id` | Get a specific movie |
| POST | `/` | Create a new movie |
| PUT | `/:id` | Update a movie |
| DELETE | `/:id` | Delete a movie |

### Example Request

```bash
# Create a movie
curl -X POST http://localhost:3000/api/movies \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Lion King",
    "releaseYear": 1994,
    "director": "Roger Allers",
    "genre": ["Animation", "Family", "Drama"],
    "rating": 8.5
  }'
```

## 🎨 Frontend Features

- **Movie List**: Display all movies in a responsive grid
- **Add Movie**: Form to create new movies with validation
- **Delete Movie**: Remove movies with confirmation dialog
- **Loading States**: User-friendly loading and error handling
- **Responsive Design**: Works on desktop and mobile devices
- **Beautiful UI**: Gradient backgrounds and smooth animations

## 🧪 Testing

Backend unit tests (10 tests):

```bash
npm test
```

Tests cover:
- Getting all movies
- Getting movies by ID
- Creating movies
- Updating movies
- Deleting movies

## 📝 Movie Data Model

```typescript
interface Movie {
  id: string
  title: string
  releaseYear: number
  director: string
  genre: string[]
  rating: number  // 0-10
}
```

## 🛠 Tech Stack

### Backend
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **Jest** - Testing framework
- **CORS** - Cross-origin requests

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **CSS3** - Styling with gradients

## 📄 License

ISC

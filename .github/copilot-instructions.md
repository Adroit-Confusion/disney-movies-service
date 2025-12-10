# Disney Movies Service - Project Setup

A TypeScript Node.js REST API for managing Disney movies with Express, Jest tests, and organized architecture.

## Project Status

- ✅ Project scaffolded with TypeScript, Express, and Jest
- ✅ Directory structure created (src/controllers, src/routes, src/models)
- ✅ npm scripts configured (build, test, dev)
- ✅ Dependencies installed
- ✅ Project successfully compiled
- ✅ All 10 tests passing

## Quick Start

### Development
```bash
npm run dev
```
Server runs on `http://localhost:3000`

### Testing
```bash
npm test
```
All 10 tests in MovieController suite pass successfully.

### Production Build
```bash
npm run build
npm start
```

## API Endpoints

- `GET /api/movies` - Get all movies
- `GET /api/movies/:id` - Get a specific movie
- `POST /api/movies` - Create a new movie
- `PUT /api/movies/:id` - Update a movie
- `DELETE /api/movies/:id` - Delete a movie

## Project Structure

```
src/
├── controllers/     # MovieController with CRUD logic
├── routes/         # Express routes for /api/movies
├── models/         # Movie TypeScript interfaces
└── index.ts        # Application entry point
```

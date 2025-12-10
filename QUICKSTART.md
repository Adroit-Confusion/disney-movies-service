# Quick Start Guide

## One-Command Setup (if both are in separate terminals)

### Terminal 1 - Start Backend
```bash
npm run dev
```
Backend runs at `http://localhost:3000`

### Terminal 2 - Start Frontend
```bash
cd frontend && npm run dev
```
Frontend runs at `http://localhost:5173`

## What to Expect

When both services are running, you can:

1. **View Movies**: The homepage displays all Disney movies
2. **Add a Movie**: Click "+ Add Movie" to open the form
   - Enter: Title, Year, Director, Genres (comma-separated), Rating
   - Click "Add Movie" to create
3. **Delete a Movie**: Click the "Delete" button on any movie card
   - Confirm the deletion in the popup
4. **Real-time Updates**: Movies list updates instantly without page refresh

## API Proxy

The frontend automatically proxies API requests to the backend:
- Frontend on port 5173 proxies to backend on port 3000
- All requests to `/api/*` are forwarded to `http://localhost:3000/api/*`

## Example Movies Included

The backend comes with sample movies:
- The Lion King (1994) - Roger Allers
- Frozen (2013) - Chris Buck

## Troubleshooting

**"Failed to fetch movies" error:**
- Make sure the backend is running on port 3000
- Check browser console for network errors
- Verify CORS is enabled (should be by default)

**Port already in use:**
- Backend: Change port in `src/index.ts` (default 3000)
- Frontend: Change port in `frontend/vite.config.ts` (default 5173)

## Development

### Testing Backend
```bash
npm test              # Run all tests
npm run test:watch   # Watch mode
npm run test:coverage # Coverage report
```

### Building for Production
```bash
# Backend
npm run build
npm start

# Frontend
cd frontend
npm run build
npm run preview
```

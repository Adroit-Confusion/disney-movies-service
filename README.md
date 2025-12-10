# Disney Movies Service

A full-stack application for managing a collection of Disney movies. The backend is a Node.js + TypeScript + Express REST API, and the frontend is a modern React + Vite single-page app. The project demonstrates secure, maintainable, and testable design, following OWASP Top 10 and Twelve-Factor App principles.

---

## Quick Start

### Backend (API)
```bash
cd disney-movies-service
npm install
npm run dev         # Start backend in development mode
npm test            # Run backend tests
```
The API will be available at `http://localhost:3000` by default.

### Frontend (React)
```bash
cd disney-movies-service/frontend
npm install
npm run dev         # Start frontend in development mode
npm test            # Run frontend tests
```
The app will be available at `http://localhost:5173` by default.

---

## API Endpoints

### Get all movies
```bash
curl http://localhost:3000/api/movies
```

### Get a movie by ID
```bash
curl http://localhost:3000/api/movies/<id>
```

### Create a new movie
```bash
curl -X POST http://localhost:3000/api/movies \
  -H "Content-Type: application/json" \
  -d '{"title":"The Lion King","releaseYear":1994,"director":"Roger Allers","genre":["Animation","Adventure"],"rating":9.0}'
```

### Update a movie
```bash
curl -X PUT http://localhost:3000/api/movies/<id> \
  -H "Content-Type: application/json" \
  -d '{"rating":8.5}'
```

### Delete a movie
```bash
curl -X DELETE http://localhost:3000/api/movies/<id>
```

---

## Security & Design

- **OWASP Top 10:** Input validation, secure HTTP headers (helmet), and authentication middleware are implemented to mitigate common web vulnerabilities.
- **Twelve-Factor App:** Configuration is managed via environment variables, codebase is cleanly separated, and dependencies are explicit.
- **Testing:** All business logic is covered by Jest unit tests, including edge cases and validation errors.
- **Frontend:** Uses functional React components, React Query for data fetching, and follows modern best practices for maintainability and security.

---

## License

MIT

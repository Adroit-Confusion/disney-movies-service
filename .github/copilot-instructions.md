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

---

# Copilot Instructions for disney-movies-service

## General Principles
- Use Node.js + TypeScript + Express for backend code.
- Use React (functional components only) + Vite for frontend code.
- Prefer React Query for data fetching in the frontend.
- Use Jest for all tests (backend and frontend).
- Follow OWASP Top 10 and Twelve-Factor App principles where practical.
- When making architectural changes, explicitly reference the OWASP Top 10 and 12-Factor App principles in your reasoning and documentation.
- Use clear, descriptive naming for all variables, functions, and components.
- Prefer early returns to reduce nesting and improve readability.
- Avoid nested promises; always use async/await for asynchronous code.
- Documentation should be concise and precise. Only comment on non-obvious logic.
- Do not add new dependencies without explicit user approval.
- Use secure defaults for all configuration and code (e.g., helmet, input validation, avoid exposing secrets).
- Logging should use appropriate log levels: `info` for normal operations, `warn` for recoverable issues, `error` for failures. Avoid logging sensitive data.

## Code Structure
- Place backend code in `src/` and organize by feature (e.g., `controllers/`, `models/`, `routes/`, `middleware/`).
- Place frontend code in `frontend/src/` and organize by feature (e.g., `components/`, `api/`, `styles/`).
- Tests should be colocated with the code they test, using `.test.ts` or `.test.tsx` suffixes.

## Test Guidance
- All new code must have corresponding Jest unit tests.
- Tests should cover edge cases and validation errors, not just the happy path.
- Use mocks/stubs for external dependencies and API calls.

## Security & Best Practices
- Validate all user input on the backend using express-validator or similar.
- Use helmet and CORS middleware with secure defaults.
- Never commit secrets or credentials to the repository.
- Use environment variables for configuration, in line with the 12-Factor App methodology.
- Follow the principle of least privilege for all access and permissions.

## Pull Request Expectations
- All pull requests must include a clear description of the change and its motivation.
- Reference relevant OWASP Top 10 and 12-Factor App principles when making architectural or security-related changes.
- Ensure all new and changed code is covered by tests.
- Update documentation (README.md, QUICKSTART.md, etc.) as needed.
- Do not introduce new dependencies without explicit approval in the PR description.
- PRs should be small, focused, and easy to review.

## Documentation
- Update README.md and QUICKSTART.md as needed for new features or changes.
- Prefer markdown tables and lists for clarity.
- Keep documentation up to date with code changes.

import { Router, Request, Response } from 'express';
import { MovieController } from '../controllers/MovieController';
import { CreateMovieDTO, UpdateMovieDTO } from '../models/Movie';

const router = Router();

// GET /api/movies - Get all movies
router.get('/', (req: Request, res: Response) => {
  const movies = MovieController.getAllMovies();
  res.json(movies);
});

// GET /api/movies/:id - Get a specific movie
router.get('/:id', (req: Request, res: Response) => {
  const movie = MovieController.getMovieById(req.params.id);
  if (!movie) {
    res.status(404).json({ error: 'Movie not found' });
    return;
  }
  res.json(movie);
});

// POST /api/movies - Create a new movie
router.post('/', (req: Request, res: Response) => {
  const { title, releaseYear, director, genre, rating } = req.body;

  if (!title || !releaseYear || !director || !genre || rating === undefined) {
    res.status(400).json({ error: 'Missing required fields' });
    return;
  }

  const data: CreateMovieDTO = {
    title,
    releaseYear: Number(releaseYear),
    director,
    genre: Array.isArray(genre) ? genre : [genre],
    rating: Number(rating)
  };

  const movie = MovieController.createMovie(data);
  res.status(201).json(movie);
});

// PUT /api/movies/:id - Update a movie
router.put('/:id', (req: Request, res: Response) => {
  const data: UpdateMovieDTO = req.body;

  if (Object.keys(data).length === 0) {
    res.status(400).json({ error: 'No fields to update' });
    return;
  }

  const movie = MovieController.updateMovie(req.params.id, data);
  if (!movie) {
    res.status(404).json({ error: 'Movie not found' });
    return;
  }

  res.json(movie);
});

// DELETE /api/movies/:id - Delete a movie
router.delete('/:id', (req: Request, res: Response) => {
  const deleted = MovieController.deleteMovie(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: 'Movie not found' });
    return;
  }

  res.status(204).send();
});

export default router;

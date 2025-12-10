import { Movie, CreateMovieDTO, UpdateMovieDTO } from '../models/Movie';

/**
 * Custom typed error for validation failures in getTopMovies
 * Extends Error to provide type safety and specific error context
 */
class ValidationError extends Error {
  constructor(
    public readonly field: string,
    public readonly value: unknown,
    message: string
  ) {
    super(message);
    this.name = 'ValidationError';
    // Ensure proper prototype chain for instanceof checks
    Object.setPrototypeOf(this, ValidationError.prototype);
  }
}

// In-memory storage for demonstration
let movies: Movie[] = [
  {
    id: '1',
    title: 'The Lion King',
    releaseYear: 1994,
    director: 'Roger Allers',
    genre: ['Animation', 'Family', 'Drama'],
    rating: 8.5
  },
  {
    id: '2',
    title: 'Frozen',
    releaseYear: 2013,
    director: 'Chris Buck',
    genre: ['Animation', 'Family', 'Musical'],
    rating: 7.4
  }
];

let nextId = 3;

export class MovieController {
  static getAllMovies(): Movie[] {
    return movies;
  }

  static getMovieById(id: string): Movie | undefined {
    return movies.find(movie => movie.id === id);
  }

  static createMovie(data: CreateMovieDTO): Movie {
    const newMovie: Movie = {
      id: String(nextId++),
      ...data
    };
    movies.push(newMovie);
    return newMovie;
  }

  static updateMovie(id: string, data: UpdateMovieDTO): Movie | undefined {
    const movie = movies.find(m => m.id === id);
    if (!movie) return undefined;

    Object.assign(movie, data);
    return movie;
  }

  static deleteMovie(id: string): boolean {
    const index = movies.findIndex(m => m.id === id);
    if (index === -1) return false;

    movies.splice(index, 1);
    return true;
  }

  /**
   * Returns the top-rated movies sorted by rating in descending order.
   * 
   * IMPROVEMENTS:
   * - Input Validation: Throws typed ValidationError for invalid parameters
   * - No Mutations: Uses Array methods that create new arrays
   * - Type Safety: Uses explicit types and custom error class
   * - Better Documentation: Clear error messages for debugging
   * 
   * @param limit - Maximum movies to return (must be integer >= 1)
   * @param minRating - Minimum rating filter (0-10, default: 0)
   * @returns Array of movies sorted by rating (highest to lowest), limited to specified count
   * @throws ValidationError if limit is invalid or minRating is out of range
   */
  static getTopMovies(limit: number, minRating: number = 0): Movie[] {
    // VALIDATION: Ensure limit is a valid positive integer
    // This check prevents accidental misuse (negative numbers, decimals, etc.)
    if (!Number.isInteger(limit)) {
      throw new ValidationError(
        'limit',
        limit,
        `Limit must be an integer, received: ${limit}`
      );
    }

    // VALIDATION: Ensure limit is at least 1
    if (limit < 1) {
      throw new ValidationError(
        'limit',
        limit,
        `Limit must be at least 1, received: ${limit}`
      );
    }

    // VALIDATION: Ensure minRating is within the valid range (0-10)
    if (!Number.isFinite(minRating) || minRating < 0 || minRating > 10) {
      throw new ValidationError(
        'minRating',
        minRating,
        `MinRating must be a number between 0 and 10, received: ${minRating}`
      );
    }

    // NO MUTATIONS: Create a new filtered array instead of modifying original
    // filter() creates a new array with matching movies
    const filtered: Movie[] = movies.filter(
      (movie: Movie) => movie.rating >= minRating
    );

    // NO MUTATIONS: sort() on the filtered array doesn't affect original
    // Because filtered is a new array, not a reference to 'movies'
    const sorted: Movie[] = filtered.sort(
      (a: Movie, b: Movie) => b.rating - a.rating
    );

    // NO MUTATIONS: slice() returns a new array and respects the limit
    // slice(0, limit) never mutates the source array
    return sorted.slice(0, limit);
  }
}

// Export ValidationError for use in route handlers and tests
export { ValidationError };


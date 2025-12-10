import { MovieController, ValidationError } from '../controllers/MovieController';
import { CreateMovieDTO } from '../models/Movie';

describe('MovieController', () => {
  beforeEach(() => {
    // Reset state before each test
    jest.clearAllMocks();
  });

  describe('getAllMovies', () => {
    it('should return an array of movies', () => {
      const movies = MovieController.getAllMovies();
      expect(Array.isArray(movies)).toBe(true);
      expect(movies.length).toBeGreaterThan(0);
    });

    it('should return movies with required properties', () => {
      const movies = MovieController.getAllMovies();
      movies.forEach(movie => {
        expect(movie).toHaveProperty('id');
        expect(movie).toHaveProperty('title');
        expect(movie).toHaveProperty('releaseYear');
        expect(movie).toHaveProperty('director');
        expect(movie).toHaveProperty('genre');
        expect(movie).toHaveProperty('rating');
      });
    });
  });

  describe('getMovieById', () => {
    it('should return a movie when found', () => {
      const movies = MovieController.getAllMovies();
      const firstMovieId = movies[0].id;
      const movie = MovieController.getMovieById(firstMovieId);
      expect(movie).toBeDefined();
      expect(movie?.id).toBe(firstMovieId);
    });

    it('should return undefined when movie not found', () => {
      const movie = MovieController.getMovieById('999');
      expect(movie).toBeUndefined();
    });
  });

  describe('createMovie', () => {
    it('should create a new movie', () => {
      const newMovieData: CreateMovieDTO = {
        title: 'Test Movie',
        releaseYear: 2023,
        director: 'Test Director',
        genre: ['Test'],
        rating: 8.0
      };

      const movie = MovieController.createMovie(newMovieData);
      expect(movie).toHaveProperty('id');
      expect(movie.title).toBe('Test Movie');
      expect(movie.director).toBe('Test Director');
    });

    it('should assign unique IDs', () => {
      const newMovieData1: CreateMovieDTO = {
        title: 'Movie 1',
        releaseYear: 2023,
        director: 'Director 1',
        genre: ['Drama'],
        rating: 7.5
      };

      const newMovieData2: CreateMovieDTO = {
        title: 'Movie 2',
        releaseYear: 2023,
        director: 'Director 2',
        genre: ['Action'],
        rating: 8.0
      };

      const movie1 = MovieController.createMovie(newMovieData1);
      const movie2 = MovieController.createMovie(newMovieData2);

      expect(movie1.id).not.toBe(movie2.id);
    });
  });

  describe('updateMovie', () => {
    it('should update an existing movie', () => {
      const movies = MovieController.getAllMovies();
      const movieId = movies[0].id;

      const updatedMovie = MovieController.updateMovie(movieId, {
        title: 'Updated Title'
      });

      expect(updatedMovie).toBeDefined();
      expect(updatedMovie?.title).toBe('Updated Title');
    });

    it('should return undefined when movie not found', () => {
      const result = MovieController.updateMovie('999', { title: 'New Title' });
      expect(result).toBeUndefined();
    });
  });

  describe('deleteMovie', () => {
    it('should delete an existing movie', () => {
      const newMovieData: CreateMovieDTO = {
        title: 'To Delete',
        releaseYear: 2023,
        director: 'Test',
        genre: ['Test'],
        rating: 7.0
      };

      const movie = MovieController.createMovie(newMovieData);
      const deleted = MovieController.deleteMovie(movie.id);

      expect(deleted).toBe(true);
      expect(MovieController.getMovieById(movie.id)).toBeUndefined();
    });

    it('should return false when movie not found', () => {
      const result = MovieController.deleteMovie('999');
      expect(result).toBe(false);
    });
  });

  describe('getTopMovies', () => {
    beforeEach(() => {
      // Add test movies with various ratings for sorting tests
      const testMovies: CreateMovieDTO[] = [
        {
          title: 'High Rated Movie',
          releaseYear: 2023,
          director: 'Director A',
          genre: ['Drama'],
          rating: 9.5
        },
        {
          title: 'Medium Rated Movie',
          releaseYear: 2022,
          director: 'Director B',
          genre: ['Action'],
          rating: 7.0
        },
        {
          title: 'Low Rated Movie',
          releaseYear: 2021,
          director: 'Director C',
          genre: ['Comedy'],
          rating: 5.0
        },
        {
          title: 'Average Rated Movie',
          releaseYear: 2020,
          director: 'Director D',
          genre: ['Drama'],
          rating: 8.0
        }
      ];

      testMovies.forEach(movie => MovieController.createMovie(movie));
    });

    it('should return movies sorted by rating in descending order', () => {
      const topMovies = MovieController.getTopMovies(10);
      
      // Verify movies are sorted highest to lowest rating
      for (let i = 0; i < topMovies.length - 1; i++) {
        expect(topMovies[i].rating).toBeGreaterThanOrEqual(topMovies[i + 1].rating);
      }
    });

    it('should respect the limit parameter', () => {
      const limit = 2;
      const topMovies = MovieController.getTopMovies(limit);
      
      expect(topMovies.length).toBe(limit);
    });

    it('should handle limit larger than number of movies', () => {
      const allMovies = MovieController.getAllMovies();
      const topMovies = MovieController.getTopMovies(100);
      
      // Should return all movies, not more
      expect(topMovies.length).toBeLessThanOrEqual(allMovies.length);
    });

    it('should filter movies by minRating', () => {
      const minRating = 7.5;
      const topMovies = MovieController.getTopMovies(10, minRating);
      
      // All returned movies should meet minimum rating requirement
      topMovies.forEach(movie => {
        expect(movie.rating).toBeGreaterThanOrEqual(minRating);
      });
    });

    it('should return empty array when minRating filters out all movies', () => {
      // Use a minRating of 10 (max valid) which will filter out all movies
      // since all test movies have ratings below 10
      const topMovies = MovieController.getTopMovies(10, 10);
      
      expect(topMovies).toEqual([]);
      expect(topMovies.length).toBe(0);
    });

    it('should return correct results with both limit and minRating', () => {
      const limit = 2;
      const minRating = 7.0;
      const topMovies = MovieController.getTopMovies(limit, minRating);
      
      // Should return at most 'limit' movies that meet minRating
      expect(topMovies.length).toBeLessThanOrEqual(limit);
      topMovies.forEach(movie => {
        expect(movie.rating).toBeGreaterThanOrEqual(minRating);
      });
    });

    it('should return top movies in order with limit of 1', () => {
      const topMovies = MovieController.getTopMovies(1);
      
      expect(topMovies.length).toBe(1);
      // Should be the highest rated movie
      const allMovies = MovieController.getAllMovies();
      const maxRating = Math.max(...allMovies.map(m => m.rating));
      expect(topMovies[0].rating).toBe(maxRating);
    });

    it('should not mutate the original movies array', () => {
      const originalMovies = MovieController.getAllMovies();
      const originalLength = originalMovies.length;
      const originalRatings = originalMovies.map(m => m.rating);
      
      // Call getTopMovies
      MovieController.getTopMovies(5, 7.0);
      
      // Verify original array is unchanged
      expect(MovieController.getAllMovies().length).toBe(originalLength);
      expect(MovieController.getAllMovies().map(m => m.rating)).toEqual(originalRatings);
    });

    it('should handle minRating of 0 (default)', () => {
      const topMovies1 = MovieController.getTopMovies(10);
      const topMovies2 = MovieController.getTopMovies(10, 0);
      
      expect(topMovies1.length).toBe(topMovies2.length);
    });

    it('should return movies with all required properties', () => {
      const topMovies = MovieController.getTopMovies(5);
      
      topMovies.forEach(movie => {
        expect(movie).toHaveProperty('id');
        expect(movie).toHaveProperty('title');
        expect(movie).toHaveProperty('releaseYear');
        expect(movie).toHaveProperty('director');
        expect(movie).toHaveProperty('genre');
        expect(movie).toHaveProperty('rating');
      });
    });

    // VALIDATION ERROR TESTS
    describe('validation errors', () => {
      it('should throw ValidationError for non-integer limit', () => {
        expect(() => MovieController.getTopMovies(2.5)).toThrow(ValidationError);
        expect(() => MovieController.getTopMovies(2.5)).toThrow(
          'Limit must be an integer'
        );
      });

      it('should throw ValidationError for negative limit', () => {
        expect(() => MovieController.getTopMovies(-1)).toThrow(ValidationError);
        expect(() => MovieController.getTopMovies(-1)).toThrow(
          'Limit must be at least 1'
        );
      });

      it('should throw ValidationError for zero limit', () => {
        expect(() => MovieController.getTopMovies(0)).toThrow(ValidationError);
        expect(() => MovieController.getTopMovies(0)).toThrow(
          'Limit must be at least 1'
        );
      });

      it('should throw ValidationError for negative minRating', () => {
        expect(() => MovieController.getTopMovies(10, -1)).toThrow(ValidationError);
        expect(() => MovieController.getTopMovies(10, -1)).toThrow(
          'MinRating must be a number between 0 and 10'
        );
      });

      it('should throw ValidationError for minRating above 10', () => {
        expect(() => MovieController.getTopMovies(10, 10.5)).toThrow(ValidationError);
        expect(() => MovieController.getTopMovies(10, 10.5)).toThrow(
          'MinRating must be a number between 0 and 10'
        );
      });

      it('should throw ValidationError for non-finite minRating', () => {
        expect(() => MovieController.getTopMovies(10, Infinity)).toThrow(ValidationError);
        expect(() => MovieController.getTopMovies(10, NaN)).toThrow(ValidationError);
      });

      it('ValidationError should have correct field property', () => {
        try {
          MovieController.getTopMovies(-5);
        } catch (error) {
          expect(error).toBeInstanceOf(ValidationError);
          if (error instanceof ValidationError) {
            expect(error.field).toBe('limit');
            expect(error.value).toBe(-5);
          }
        }
      });

      it('ValidationError should have correct field property for minRating', () => {
        try {
          MovieController.getTopMovies(10, 11);
        } catch (error) {
          expect(error).toBeInstanceOf(ValidationError);
          if (error instanceof ValidationError) {
            expect(error.field).toBe('minRating');
            expect(error.value).toBe(11);
          }
        }
      });
    });
  });
});

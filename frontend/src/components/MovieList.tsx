import { Movie } from '../api/movieApi'
import '../styles/MovieList.css'

interface MovieListProps {
  movies: Movie[]
  onDelete: (id: string) => Promise<void>
}

function MovieList({ movies, onDelete }: MovieListProps) {
  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      await onDelete(id)
    }
  }

  return (
    <div className="movie-list">
      <h2>Movies ({movies.length})</h2>
      <div className="movies-grid">
        {movies.map(movie => (
          <div key={movie.id} className="movie-card">
            <div className="movie-header">
              <h3>{movie.title}</h3>
              <span className="movie-rating">⭐ {movie.rating}</span>
            </div>
            <div className="movie-details">
              <p><strong>Director:</strong> {movie.director}</p>
              <p><strong>Year:</strong> {movie.releaseYear}</p>
              <div className="movie-genres">
                {movie.genre.map(g => (
                  <span key={g} className="genre-tag">{g}</span>
                ))}
              </div>
            </div>
            <button
              className="btn btn-danger"
              onClick={() => handleDelete(movie.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MovieList

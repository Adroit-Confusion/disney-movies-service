import { useState, useEffect } from 'react'
import { Movie, CreateMovieDTO, movieApi } from '../api/movieApi'
import MovieForm from './MovieForm'
import MovieList from './MovieList'
import '../styles/App.css'

function App() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    loadMovies()
  }, [])

  const loadMovies = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await movieApi.getAllMovies()
      setMovies(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load movies')
    } finally {
      setLoading(false)
    }
  }

  const handleAddMovie = async (formData: CreateMovieDTO) => {
    try {
      const newMovie = await movieApi.createMovie(formData)
      setMovies([...movies, newMovie])
      setShowForm(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add movie')
    }
  }

  const handleDeleteMovie = async (id: string) => {
    try {
      await movieApi.deleteMovie(id)
      setMovies(movies.filter(m => m.id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete movie')
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎬 Disney Movies Service</h1>
        <p>Manage your favorite Disney movies</p>
      </header>

      <main className="app-main">
        {error && <div className="error-message">{error}</div>}

        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Add Movie'}
        </button>

        {showForm && (
          <MovieForm onSubmit={handleAddMovie} />
        )}

        {loading ? (
          <div className="loading">Loading movies...</div>
        ) : movies.length === 0 ? (
          <div className="empty-state">
            <p>No movies yet. Add one to get started!</p>
          </div>
        ) : (
          <MovieList 
            movies={movies} 
            onDelete={handleDeleteMovie}
          />
        )}
      </main>
    </div>
  )
}

export default App

import { useState } from 'react'
import { CreateMovieDTO } from '../api/movieApi'
import '../styles/MovieForm.css'

interface MovieFormProps {
  onSubmit: (data: CreateMovieDTO) => Promise<void>
}

function MovieForm({ onSubmit }: MovieFormProps) {
  const [formData, setFormData] = useState<CreateMovieDTO>({
    title: '',
    releaseYear: new Date().getFullYear(),
    director: '',
    genre: [],
    rating: 7.0
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'releaseYear' || name === 'rating' ? parseFloat(value) : value
    }))
  }

  const handleGenreChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const genres = e.target.value.split(',').map(g => g.trim()).filter(g => g)
    setFormData(prev => ({
      ...prev,
      genre: genres
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title || !formData.director || formData.genre.length === 0) {
      setError('Please fill in all fields')
      return
    }

    try {
      setLoading(true)
      setError(null)
      await onSubmit(formData)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add movie')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <h2>Add New Movie</h2>

      {error && <div className="form-error">{error}</div>}

      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g., The Lion King"
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="releaseYear">Release Year</label>
          <input
            id="releaseYear"
            type="number"
            name="releaseYear"
            value={formData.releaseYear}
            onChange={handleChange}
            min="1900"
            max={new Date().getFullYear()}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="rating">Rating</label>
          <input
            id="rating"
            type="number"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            min="0"
            max="10"
            step="0.1"
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="director">Director</label>
        <input
          id="director"
          type="text"
          name="director"
          value={formData.director}
          onChange={handleChange}
          placeholder="e.g., Roger Allers"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="genre">Genres (comma-separated)</label>
        <input
          id="genre"
          type="text"
          value={formData.genre.join(', ')}
          onChange={handleGenreChange}
          placeholder="e.g., Animation, Family, Drama"
          required
        />
      </div>

      <button 
        type="submit" 
        className="btn btn-success"
        disabled={loading}
      >
        {loading ? 'Adding...' : 'Add Movie'}
      </button>
    </form>
  )
}

export default MovieForm

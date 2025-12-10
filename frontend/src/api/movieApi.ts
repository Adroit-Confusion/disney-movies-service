export interface Movie {
  id: string
  title: string
  releaseYear: number
  director: string
  genre: string[]
  rating: number
}

export interface CreateMovieDTO {
  title: string
  releaseYear: number
  director: string
  genre: string[]
  rating: number
}

const API_BASE_URL = '/api'

export const movieApi = {
  async getAllMovies(): Promise<Movie[]> {
    const response = await fetch(`${API_BASE_URL}/movies`)
    if (!response.ok) {
      throw new Error('Failed to fetch movies')
    }
    return response.json()
  },

  async getMovieById(id: string): Promise<Movie> {
    const response = await fetch(`${API_BASE_URL}/movies/${id}`)
    if (!response.ok) {
      throw new Error('Failed to fetch movie')
    }
    return response.json()
  },

  async createMovie(data: CreateMovieDTO): Promise<Movie> {
    const response = await fetch(`${API_BASE_URL}/movies`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })
    if (!response.ok) {
      throw new Error('Failed to create movie')
    }
    return response.json()
  },

  async updateMovie(id: string, data: Partial<CreateMovieDTO>): Promise<Movie> {
    const response = await fetch(`${API_BASE_URL}/movies/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })
    if (!response.ok) {
      throw new Error('Failed to update movie')
    }
    return response.json()
  },

  async deleteMovie(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/movies/${id}`, {
      method: 'DELETE'
    })
    if (!response.ok) {
      throw new Error('Failed to delete movie')
    }
  }
}

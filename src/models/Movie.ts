export interface Movie {
  id: string;
  title: string;
  releaseYear: number;
  director: string;
  genre: string[];
  rating: number;
}

export interface CreateMovieDTO {
  title: string;
  releaseYear: number;
  director: string;
  genre: string[];
  rating: number;
}

export interface UpdateMovieDTO {
  title?: string;
  releaseYear?: number;
  director?: string;
  genre?: string[];
  rating?: number;
}

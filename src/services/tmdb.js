const BASE_URL = import.meta.env.VITE_API_URL;

/* ===========================
   Helper
=========================== */
const fetchFromBackend = async (endpoint) => {
  const res = await fetch(`${BASE_URL}${endpoint}`);

  if (!res.ok) {
    throw new Error(`Backend Error: ${res.status}`);
  }

  return res.json();
};

/* ===========================
   MOVIES
=========================== */

export const getPopularMovies = async (page = 1) => {
  return fetchFromBackend(`/movies/popular?page=${page}`);
};

export const getTopRatedMovies = async (page = 1) => {
  return fetchFromBackend(`/movies/top-rated?page=${page}`);
};

export const getMovieVideos = async (movieId) => {
  return fetchFromBackend(`/movies/${movieId}/videos`);
};

/* ===========================
   CELEBRITIES
=========================== */

export const getPopularCelebrities = async (page = 1) => {
  return fetchFromBackend(`/celebrities/popular?page=${page}`);
};

export const getCelebrityDetails = async (id) => {
  return fetchFromBackend(`/celebrities/${id}`);
};

export const getCelebrityMovies = async (id) => {
  return fetchFromBackend(`/celebrities/${id}/movies`);
};

/* ===========================
   SEARCH
=========================== */

export const searchMovies = async (query, page = 1) => {
  return fetchFromBackend(`/search?q=${encodeURIComponent(query)}&page=${page}`);
};
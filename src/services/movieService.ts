import type { Movie } from "@/types/movie";

type MoviesResponse = {
  results: Movie[];
};

const BASE_URL = "https://api.themoviedb.org/3/search/movie";

export async function fetchMovies(query: string): Promise<Movie[]> {
  const searchParams = new URLSearchParams({ query });

  const res = await fetch(`${BASE_URL}?${searchParams.toString()}`, {
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
    },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch movies: ${res.status}`);
  }

  const data: MoviesResponse = await res.json();

  return data.results;
}

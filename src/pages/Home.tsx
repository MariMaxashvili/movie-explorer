import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getPopularMovies, searchMovies } from "../api/tmdb";
import type { Movie } from "../types/movie";
import MovieList from "../components/MovieList";

function Home() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";

  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = query
          ? await searchMovies(query)
          : await getPopularMovies();
        if (!cancelled) setMovies(data.results);
      } catch (err) {
        console.error(err);
        if (!cancelled) setError("Could not load movies. Please try again.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [query]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">
        {query ? `Results for "${query}"` : "Popular Movies"}
      </h1>
      {movies.length === 0 ? (
        <p>No movies found.</p>
      ) : (
        <MovieList movies={movies} />
      )}
    </section>
  );
}

export default Home;

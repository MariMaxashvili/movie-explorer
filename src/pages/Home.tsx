import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import MovieList from "../components/MovieList";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import {
  fetchNowPlayingMovies,
  fetchPopularMovies,
  fetchSearchMovies,
} from "../features/movies/moviesSlice";
import Loader from "../components/Loader";

function Home() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";
  const dispatch = useAppDispatch();
  const movies = useAppSelector((state) => state.movies.popular);
  const status = useAppSelector((state) => state.movies.popularStatus);
  const error = useAppSelector((state) => state.movies.popularError);
  const nowPlaying = useAppSelector((state) => state.movies.nowPlaying);
  const statusNowPlaying = useAppSelector(
    (state) => state.movies.nowPlayingStatus,
  );
  const errorNowPlaying = useAppSelector(
    (state) => state.movies.nowPlayingError,
  );

  const searchStatus = useAppSelector((state) => state.movies.searchStatus);
  const searchError = useAppSelector((state) => state.movies.searchError);
  const searchResults = useAppSelector((state) => state.movies.searchResults);

  useEffect(() => {
    if (query) {
      dispatch(fetchSearchMovies(query));
      return;
    }
    dispatch(fetchPopularMovies());
    dispatch(fetchNowPlayingMovies());
  }, [dispatch, query]);

  if (status === "loading") return <Loader text="Loading movies..." />;
  if (status === "failed") return <p>{error}</p>;
  if (statusNowPlaying === "loading")
    return <Loader text="Loading movies..." />;
  if (statusNowPlaying === "failed") return <p>{errorNowPlaying}</p>;

  if (query) {
    if (searchStatus === "loading") return <Loader text="Searching..." />;
    if (searchStatus === "failed") return <p role="alert">{searchError}</p>;

    return (
      <section>
        <h1 className="mb-6 text-2xl font-bold">Results for “{query}”</h1>
        {searchResults.length > 0 ? (
          <MovieList movies={searchResults} />
        ) : (
          <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface/50 px-6 py-12 text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft text-accent">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="h-7 w-7"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
            </div>

            <h2 className="text-lg font-semibold">No movies found</h2>
            <p className="mt-2 max-w-sm text-sm text-muted">
              We couldn't find anything matching{" "}
              <span className="font-medium text-white">“{query}”</span>.
            </p>
          </div>
        )}
      </section>
    );
  }

  return (
    <div className="space-y-16 py-8">
      <section className="space-y-6">
        <header className="border-b border-border pb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Discover
          </p>
          <h2 className="mt-1 text-2xl font-bold md:text-3xl">
            Popular Movies
          </h2>
        </header>
        <MovieList movies={movies} />
      </section>

      <section className="space-y-6 border-t border-border pt-10">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            In theatres
          </p>
          <h2 className="mt-1 text-2xl font-bold md:text-3xl">Now Playing</h2>
        </header>
        <MovieList movies={nowPlaying} />
      </section>
    </div>
  );
}

export default Home;

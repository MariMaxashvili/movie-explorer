import { Link } from "react-router-dom";
import type { Movie } from "../types/movie";

interface MovieCardProps {
  movie: Movie;
}
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function MovieCard({ movie }: MovieCardProps) {
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "N/A";
  const rating = movie.vote_average.toFixed(1);

  return (
    <article className="group relative">
      <Link to={`/movie/${movie.id}`} className="block">
        <div className="relative aspect-2/3 overflow-hidden rounded-xl bg-surface">
          {movie.poster_path ? (
            <img
              src={`${IMAGE_BASE_URL}${movie.poster_path}`}
              alt={`${movie.title} poster`}
              className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-4 text-center text-sm text-muted">
              No poster
            </div>
          )}

          <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-black/75 px-2 py-0.5 text-xs font-semibold ring-1 ring-white/10 backdrop-blur-md">
            <span className="text-star">★</span>
            {rating}
          </div>

          <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/95 via-black/30 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <p className="line-clamp-3 text-[11px] leading-relaxed text-white/85">
              {movie.overview || "No description available."}
            </p>
          </div>
        </div>

        <div className="mt-2.5 px-0.5">
          <h2 className="truncate text-sm font-semibold">{movie.title}</h2>
          <p className="text-xs text-muted">{year}</p>
        </div>
      </Link>
    </article>
  );
}

export default MovieCard;

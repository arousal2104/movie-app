// src/components/Movies/MovieCard.jsx
import { Link } from 'react-router-dom';

function MovieCard({ movie }) {
  return (
    <Link
      to={`/movies/${movie.id}`}
      className="block bg-white rounded-xl shadow-md overflow-hidden flex flex-col hover:shadow-lg hover:-translate-y-1 transition"
    >
      <div className="aspect-[2/3] bg-slate-200 overflow-hidden">
        <img
          src={movie.poster_url}
          alt={movie.title}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex-1 p-4 flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-slate-900 line-clamp-2">
          {movie.title}
        </h3>

        <p className="text-sm text-slate-600 line-clamp-3">
          {movie.overview}
        </p>

        <div className="mt-auto flex items-center justify-between text-xs text-slate-500">
          <span>公開日: {movie.release_date}</span>
          <span className="font-semibold text-amber-500">
            ★ {movie.rating}
          </span>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;

// src/components/Movies/MovieList.jsx
import { useEffect, useState } from 'react';
import { apiClient } from '../../api/client';
import MovieCard from './MovieCard';

function MovieList() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  // 映画一覧を取得する共通関数
  const fetchMovies = async (searchQuery = '') => {
    try {
      setLoading(true);
      setError('');

      const res = await apiClient.get('/movies', {
        params: { query: searchQuery },
      });

      setMovies(res.data.data ?? []);
    } catch (e) {
      console.error(e);
      setError('映画情報の取得に失敗しました。');
    } finally {
      setLoading(false);
    }
  };

  // 初回マウント時に一覧取得
  useEffect(() => {
    fetchMovies('');
  }, []);

  // フォーム送信時
  const handleSubmit = (e) => {
    e.preventDefault();
    fetchMovies(query);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-4">
      <h2 className="text-2xl font-bold mb-4 text-slate-900">
        映画一覧
      </h2>

      <form onSubmit={handleSubmit} className="mb-6 flex gap-3">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="タイトルで検索…（例: Sample）"
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white
                     hover:bg-blue-700 disabled:bg-slate-400"
          disabled={loading}
        >
          {loading ? '検索中…' : '検索'}
        </button>
      </form>

      {loading && <p className="text-slate-500">読み込み中です...</p>}

      {error && !loading && (
        <p className="text-red-500 mb-4">{error}</p>
      )}

      {!loading && !error && movies.length === 0 && (
        <p className="text-slate-500">映画が見つかりませんでした。</p>
      )}

      {!loading && !error && movies.length > 0 && (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default MovieList;

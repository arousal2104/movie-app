import { useEffect, useState } from 'react';
import { apiClient } from '../api/client';
import MovieSearchForm from '../components/Movies/MovieSearchForm';
import MovieList from '../components/Movies/MovieList';
import MoviePagination from '../components/Movies/MoviePagination';

function Home() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchMovies = async (q = query, p = page) => {
    try {
      setLoading(true);
      setError('');
      const res = await apiClient.get('/movies', {
        params: { query: q, page: p },
      });

      setMovies(res.data.data ?? []);
      setPage(res.data.page ?? 1);
      setTotalPages(res.data.total_pages ?? 1);
    } catch (e) {
      console.error(e);
      setError('映画情報の取得に失敗しました。');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // 初期表示で人気映画一覧などを表示したい場合ここでfetchMovies()
    fetchMovies('', 1);
  }, []);

  const handleSearch = (newQuery) => {
    setQuery(newQuery);
    setPage(1);
    fetchMovies(newQuery, 1);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
    fetchMovies(query, newPage);
  };

  return (
    <div className="container">
      <h1>映画検索アプリ</h1>

      <MovieSearchForm onSearch={handleSearch} />

      {loading && <p>読み込み中...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && !error && (
        <>
          <MovieList movies={movies} />
          <MoviePagination
            page={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}

export default Home;

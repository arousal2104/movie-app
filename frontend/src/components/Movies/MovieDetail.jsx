// src/components/Movies/MovieDetail.jsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiClient } from '../../api/client';

function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        setError('');

        const res = await apiClient.get(`/movies/${id}`);
        setMovie(res.data);
      } catch (e) {
        console.error(e);
        setError('映画の詳細情報の取得に失敗しました。');
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) {
    return <p className="text-slate-500">読み込み中です...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  if (!movie) {
    return <p className="text-slate-500">映画が見つかりませんでした。</p>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-sm text-slate-600 hover:text-slate-900 underline"
      >
        ← 一覧に戻る
      </button>

      <div className="flex flex-col md:flex-row gap-8 bg-white rounded-xl shadow-md p-6">
        <div className="md:w-1/3">
          <div className="aspect-[2/3] bg-slate-200 overflow-hidden rounded-lg">
            <img
              src={movie.poster_url}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="md:w-2/3 flex flex-col gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {movie.title}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              公開日: {movie.release_date}
            </p>
          </div>

          <p className="text-slate-700 leading-relaxed">
            {movie.overview}
          </p>

          <div className="text-sm text-slate-600">
            <p>ジャンル: {movie.genres?.join(' / ')}</p>
            <p>上映時間: {movie.runtime} 分</p>
          </div>

          <div className="mt-2 text-amber-500 font-semibold">
            ★ {movie.rating}
          </div>
        </div>
      </div>
    </div>
  );
}


export default MovieDetail;
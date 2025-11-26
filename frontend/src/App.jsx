// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import MovieList from './components/Movies/MovieList';
import MovieDetail from './components/Movies/MovieDetail';

function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      {/* ヘッダー */}
      <header className="bg-white border-b shadow-sm">
        <div className="mx-auto max-w-5xl px-4 py-4">
          <h1 className="text-2xl font-bold text-slate-900">
            映画情報アプリ
          </h1>
        </div>
      </header>

      {/* ルーティング部分 */}
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Routes>
          <Route path="/" element={<MovieList />} />
          <Route path="/movies/:id" element={<MovieDetail />} />
        </Routes>
      </main>
    </div>
  );
}


export default App;
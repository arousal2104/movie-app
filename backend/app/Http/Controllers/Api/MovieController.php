<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class MovieController extends Controller
{
    // /api/movies
    public function index(Request $request)
    {
        $query = trim($request->query('query', ''));
        $page  = max(1, (int) $request->query('page', 1));

        $apiKey = env('OMDB_API_KEY');

        // キーワードが空なら適当なデフォルト
        if ($query === '') {
            $query = 'movie';
        }

        // ---- OMDb にリクエスト ----
        try {
            $response = Http::get('http://www.omdbapi.com/', [
                'apikey' => $apiKey,
                's'      => $query,
                'type'   => 'movie',
                'page'   => $page,
            ]);
        } catch (\Throwable $e) {
            // ここで 500 にせず、200 でエラー内容を返す
            return response()->json([
                'data'        => [],
                'page'        => $page,
                'total_pages' => 1,
                'error'       => 'リクエストエラー: '.$e->getMessage(),
            ]);
        }

        // HTTP ステータスが 200 以外
        if (! $response->ok()) {
            return response()->json([
                'data'        => [],
                'page'        => $page,
                'total_pages' => 1,
                'error'       => 'HTTPエラー: status '.$response->status(),
            ]);
        }

        $json = $response->json();

        // OMDb 独自のエラー（APIキー不正・ヒットなし 等）
        if (!is_array($json) || ($json['Response'] ?? 'False') === 'False') {
            return response()->json([
                'data'        => [],
                'page'        => $page,
                'total_pages' => 1,
                'error'       => $json['Error'] ?? 'OMDb API error',
            ]);
        }

        // フロント用に整形
        $movies = array_map(function ($item) {
            return [
                'id'           => $item['imdbID'],
                'title'        => $item['Title'],
                'overview'     => '',
                'poster_url'   => $item['Poster'] !== 'N/A'
                                    ? $item['Poster']
                                    : 'https://placehold.jp/200x300.png',
                'release_date' => $item['Year'] ?? '',
                'rating'       => null,
            ];
        }, $json['Search'] ?? []);

        $totalResults = (int) ($json['totalResults'] ?? count($movies));
        $perPage      = count($movies) ?: 10;
        $totalPages   = (int) ceil($totalResults / max(1, $perPage));

        return response()->json([
            'data'        => $movies,
            'page'        => $page,
            'total_pages' => $totalPages,
            'error'       => null,
        ]);
    }

    // /api/movies/{id}
    public function show($id)
    {
        $apiKey = env('OMDB_API_KEY');

        try {
            $response = Http::get('http://www.omdbapi.com/', [
                'apikey' => $apiKey,
                'i'      => $id,
                'plot'   => 'full', // 概要長め
            ]);
        } catch (\Throwable $e) {
            return response()->json([
                'message' => 'リクエストエラー: '.$e->getMessage(),
            ]);
        }

        if (! $response->ok()) {
            return response()->json([
                'message' => 'HTTPエラー: status '.$response->status(),
            ]);
        }

        $data = $response->json();

        if (!is_array($data) || ($data['Response'] ?? 'False') === 'False') {
            return response()->json([
                'message' => $data['Error'] ?? 'Movie not found',
            ], 404);
        }

        $movie = [
            'id'           => $data['imdbID'],
            'title'        => $data['Title'],
            'overview'     => $data['Plot'] ?? '',
            'poster_url'   => $data['Poster'] !== 'N/A'
                                ? $data['Poster']
                                : 'https://placehold.jp/200x300.png',
            'release_date' => $data['Released'] ?? $data['Year'] ?? '',
            'rating'       => isset($data['imdbRating']) && $data['imdbRating'] !== 'N/A'
                                ? (float) $data['imdbRating']
                                : null,
            'genres'       => isset($data['Genre'])
                                ? array_map('trim', explode(',', $data['Genre']))
                                : [],
            'runtime'      => $data['Runtime'] ?? null,
        ];

        return response()->json($movie);
    }
}

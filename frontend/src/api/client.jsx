// src/api/client.js
import axios from 'axios';

export const apiClient = axios.create({
  baseURL: '/api',  // Vite proxyでLaravelに繋がる
  timeout: 5000,
});

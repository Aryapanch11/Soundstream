import axios from 'axios';

// ✅ Create axios instance
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // 👈 localhost backend
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true, // cookies support
  timeout: 10000, // optional safety timeout
});

// ✅ Request Interceptor → Add JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Response Interceptor → Handle errors gracefully
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      console.warn('Unauthorized! Redirecting to login...');
      localStorage.removeItem('token');
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    } else if (error.code === 'ECONNABORTED') {
      console.error('⏳ Request timeout. Try again later.');
    } else if (!error.response) {
      console.error('🚫 Server not reachable. Check if backend is running.');
    } else {
      console.error('❌ API Error:', error.response.data?.message || error.message);
    }

    return Promise.reject(error);
  }
);

//
// ✅ Auth API methods
//
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  validateToken: () => api.get('/auth/me'),
};

//
// ✅ Songs API methods
//
export const songsAPI = {
  getAllSongs: () => api.get('/songs'),
  getSongById: (id) => api.get(`/songs/${id}`),
  searchSongs: (query) => api.get(`/songs/search?keyword=${query}`),
  uploadSong: (formData) =>
    api.post('/songs/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  uploadPoster: (songId, formData) =>
    api.post(`/songs/${songId}/poster`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  getUserSongs: () => api.get('/songs/user/uploads'),
};

export default api;

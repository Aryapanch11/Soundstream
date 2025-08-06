import axios from 'axios';

const api = axios.create({
  baseURL: 'http://192.168.29.81:5000/api',
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true,
});

// Add retry logic
api.interceptors.response.use(undefined, async (err) => {
  const { config } = err;
  if (!config || !config.retry) {
    return Promise.reject(err);
  }
  config.retry -= 1;
  if (config.retry === 0) {
    return Promise.reject(err);
  }
  // Delay before retrying
  await new Promise(resolve => setTimeout(resolve, 1000));
  return api(config);
});

// Request interceptor for adding token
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

// Response interceptor for handling common errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config;

    // If we don't have a retry property or we've reached max retries, handle error
    if (!config || !config.retry) {
      if (error.response?.status === 401) {
        console.log('Unauthorized access - redirecting to login');
        localStorage.removeItem('token');
        if (!window.location.pathname.includes('/login')) {
          window.location.href = '/login';
        }
      } else if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
        console.log('Connection timeout - please check your internet connection');
      } else if (!error.response) {
        console.log('Network error - please check if the server is running');
      }
      return Promise.reject(error);
    }

    // Implement retry logic
    config.retry -= 1;
    const delayTime = config.retryDelay(config.retry);
    
    console.log(`Retrying request... Attempts left: ${config.retry}`);
    await new Promise(resolve => setTimeout(resolve, delayTime));
    
    return api(config);
  }
);

// Auth API methods
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  validateToken: () => api.get('/auth/me')
};

// Songs API methods
export const songsAPI = {
  getAllSongs: () => api.get('/songs'),
  getSongById: (id) => api.get(`/songs/${id}`),
  searchSongs: (query) => api.get(`/songs/search?keyword=${query}`),
  uploadSong: (formData) => api.post('/songs/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  uploadPoster: (songId, formData) => api.post(`/songs/${songId}/poster`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  // New endpoint for user's uploads
  getUserSongs: () => api.get('/songs/user/uploads')
};

export default api;
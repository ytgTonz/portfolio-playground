import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || error.message || 'An error occurred';
    return Promise.reject(new Error(message));
  }
);

// API endpoints
export const portfolioAPI = {
  // Profile endpoints
  getProfile: () => api.get('/profile'),
  
  // Projects endpoints
  getProjects: (type = 'all') => api.get(`/projects?type=${type}`),
  getProject: (id) => api.get(`/projects/${id}`),
  
  // Blog endpoints
  getBlogPosts: (limit = 10) => api.get(`/blog/posts?limit=${limit}`),
  getBlogPost: (id) => api.get(`/blog/posts/${id}`),
  
  // Gallery endpoints
  getGalleryPhotos: (page = 1) => api.get(`/gallery/photos?page=${page}`),
  
  // Products/Services endpoints
  getProducts: () => api.get('/products'),
  
  // Contact endpoints
  submitContact: (data) => api.post('/contact', data),
  
  // Analytics endpoints
  trackEvent: (event, data = {}) => api.post('/analytics', {
    event,
    data,
    timestamp: Date.now(),
    url: window.location.href,
    userAgent: navigator.userAgent,
  }),
  
  // Stats endpoints
  getStats: () => api.get('/stats'),
  
  // CV download
  downloadCV: () => api.get('/cv/download', { responseType: 'blob' }),
};

export default portfolioAPI;
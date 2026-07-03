import axios from 'axios';

// Create central Axios instance
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach JWT Token from localStorage if exists
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle errors globally (e.g. 401 unauthorized logout)
API.interceptors.response.use(
  (response) => response,
  (error) => {
    // Check if unauthorized (token expired, blacklisted, or tampered)
    if (error.response && error.response.status === 401) {
      console.warn('Unauthorized request detected (401) - clearing credentials');
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      
      // Redirect to login if window is available and we aren't already on landing or register pages
      if (
        typeof window !== 'undefined' && 
        window.location.pathname !== '/' && 
        window.location.pathname !== '/login' && 
        window.location.pathname !== '/register'
      ) {
        window.location.href = '/login?expired=true';
      }
    }
    
    // Pass errors along
    return Promise.reject(error);
  }
);

export default API;

import axios from 'axios';

const api = axios.create({
  baseURL: '', // Empty because Vite proxy will redirect relative paths starting with /api to backend
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request Interceptor: Attach JWT Token if it exists
api.interceptors.request.use(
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

// Response Interceptor: Handle common error codes
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // If unauthorized, clear invalid token and redirect if needed
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      // If we are not already on login page, we can let the context handle logout
    }
    return Promise.reject(error);
  }
);

export default api;

import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
})

api.interceptors.request.use(
  (config) => {
    try {
      const isAdminRoute =
        typeof window !== 'undefined' &&
        window.location.pathname.startsWith('/admin') &&
        window.location.pathname !== '/admin/login';

      const userToken = localStorage.getItem('token');
      const adminToken = localStorage.getItem('adminToken');

      let candidateToken = isAdminRoute
        ? (adminToken || userToken)
        : (userToken || adminToken);

      if (!candidateToken && typeof document !== 'undefined') {
        const cookies = document.cookie.split('; ');
        const cUser = cookies.find((row) => row.startsWith('token='))?.split('=')[1];
        const cAdmin = cookies.find((row) => row.startsWith('adminToken='))?.split('=')[1];
        candidateToken = isAdminRoute ? (cAdmin || cUser) : (cUser || cAdmin);
      }

      if (
        candidateToken &&
        candidateToken !== 'undefined' &&
        candidateToken !== 'null' &&
        typeof candidateToken === 'string' &&
        candidateToken.trim() !== ''
      ) {
        const cleanToken = candidateToken.trim();
        config.headers.Authorization = `Bearer ${cleanToken}`;
        config.headers['x-auth-token'] = cleanToken;
      }
    } catch {
      // Storage access may fail in restricted contexts
    }
    return config;
  },
  (error) => Promise.reject(error),
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const url = error.config?.url || '';
      const isAuthEndpoint =
        url.includes('/login') ||
        url.includes('/signup') ||
        url.includes('/forgot-password');

      if (!isAuthEndpoint && typeof window !== 'undefined') {
        const isAdminRoute = window.location.pathname.startsWith('/admin');
        try {
          if (isAdminRoute) {
            localStorage.removeItem('adminToken');
          } else {
            localStorage.removeItem('token');
          }
        } catch {
          // Ignore storage cleanup errors
        }
      }
    }
    return Promise.reject(error);
  },
)

console.log('API base URL:', api.defaults.baseURL)

export default api

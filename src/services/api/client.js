import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { Accept: 'application/json' },
  timeout: 20000
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('roadmate_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

function signOut() {
  localStorage.removeItem('roadmate_token');
  localStorage.removeItem('roadmate_refresh_token');
  localStorage.removeItem('roadmate_user');
  if (!['/', '/login', '/register'].includes(window.location.pathname)) {
    window.location.href = '/login?expired=1';
  }
}

// An expired access token is renewed once, then the request is repeated.
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const request = error.config;
    if (error.response?.status !== 401 || request._retry || request.url.startsWith('/auth/login')) {
      return Promise.reject(error);
    }
    request._retry = true;
    const refresh = localStorage.getItem('roadmate_refresh_token');
    if (!refresh) {
      signOut();
      return Promise.reject(error);
    }
    try {
      const res = await axios.post(`${API_BASE_URL}/auth/refresh/`, { refresh });
      localStorage.setItem('roadmate_token', res.data.access);
      if (res.data.refresh) localStorage.setItem('roadmate_refresh_token', res.data.refresh);
      return apiClient(request);
    } catch (refreshError) {
      // Only sign out if the server rejected the token, not when the network dropped.
      if (refreshError.response) signOut();
      return Promise.reject(refreshError);
    }
  }
);

/** The server's own explanation of what went wrong, as one line. */
export function apiError(error) {
  if (!error.response) return 'No connection to Roadmate. Check your internet and try again.';
  const data = error.response.data;
  if (!data || typeof data !== 'object') return 'Something went wrong. Please try again.';
  return [].concat(...Object.values(data)).filter((v) => typeof v === 'string').join(' ')
    || 'Something went wrong. Please try again.';
}

export default apiClient;

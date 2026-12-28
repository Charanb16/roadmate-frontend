import axios from 'axios';
import { handleMockRequest } from './mockApiInterceptor';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
// Demo data is opt-in, so a broken backend shows as an error instead of fake success.
export const DEMO_MODE = import.meta.env.VITE_ENABLE_MOCK_FALLBACK === 'true';
const ENABLE_MOCK_FALLBACK = DEMO_MODE;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  timeout: 10000
});

// Flag to track whether currently operating on Mock Fallback or Live DRF Backend
let isUsingMock = false;

export function getApiMode() {
  return isUsingMock ? 'DEMO_SIMULATION' : 'LIVE_DRF_BACKEND';
}

export function setForceMock(enable) {
  isUsingMock = enable;
}

// Request Interceptor: Inject JWT Bearer Token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('roadmate_token');
    if (token && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Token refresh and Mock fallback
apiClient.interceptors.response.use(
  (response) => {
    isUsingMock = false;
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // 1. If 401 and not already retried, attempt token refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem('roadmate_refresh_token');

      if (refreshToken) {
        try {
          const res = await axios.post(`${API_BASE_URL}/auth/refresh/`, { refresh: refreshToken });
          const newAccess = res.data.access;
          localStorage.setItem('roadmate_token', newAccess);
          originalRequest.headers.Authorization = `Bearer ${newAccess}`;
          return apiClient(originalRequest);
        } catch (refreshErr) {
          // Token expired or invalid
          localStorage.removeItem('roadmate_token');
          localStorage.removeItem('roadmate_refresh_token');
          localStorage.removeItem('roadmate_user');
          if (window.location.pathname !== '/login' && window.location.pathname !== '/') {
            window.location.href = '/login?expired=1';
          }
          return Promise.reject(refreshErr);
        }
      }
    }

    // 2. If Network Error / Backend unreachable and mock fallback is enabled, use mockApiInterceptor
    const isNetworkError = !error.response || error.code === 'ERR_NETWORK' || error.message.includes('Network Error');
    if (ENABLE_MOCK_FALLBACK && (isNetworkError || isUsingMock)) {
      isUsingMock = true;
      console.info('[Roadmate API Client] Using Mock Simulation for:', originalRequest.url);
      try {
        const mockResponse = await handleMockRequest(originalRequest);
        return mockResponse;
      } catch (mockError) {
        return Promise.reject(mockError);
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;

import apiClient from './client';

export const authService = {
  async register(data) {
    const response = await apiClient.post('/auth/register/', data);
    return response.data;
  },

  async login(credentials) {
    const response = await apiClient.post('/auth/login/', credentials);
    return response.data;
  },

  async refreshToken(refreshToken) {
    const response = await apiClient.post('/auth/refresh/', { refresh: refreshToken });
    return response.data;
  },

  async getMe() {
    const response = await apiClient.get('/auth/me/');
    return response.data;
  },

  async updateMe(data) {
    const response = await apiClient.patch('/auth/me/', data);
    return response.data;
  },

  async logout() {
    try {
      await apiClient.post('/auth/logout/');
    } catch (e) {
      // Ignore network errors on logout
    }
  }
};

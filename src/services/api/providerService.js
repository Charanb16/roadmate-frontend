import apiClient from './client';

export const providerService = {
  async getProviders(params = {}) {
    const response = await apiClient.get('/providers/', { params });
    return response.data;
  },

  async getProvider(id) {
    const response = await apiClient.get(`/providers/${id}/`);
    return response.data;
  },

  async updateAvailability(status) {
    const response = await apiClient.patch('/providers/availability/', { status });
    return response.data;
  }
};

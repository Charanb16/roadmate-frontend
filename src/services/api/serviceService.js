import apiClient from './client';

export const serviceService = {
  async getServices() {
    const response = await apiClient.get('/services/');
    return response.data;
  },

  async getService(id) {
    const response = await apiClient.get(`/services/${id}/`);
    return response.data;
  }
};

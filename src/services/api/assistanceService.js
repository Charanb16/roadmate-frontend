import apiClient from './client';

export const assistanceService = {
  async getRequests(params = {}) {
    const response = await apiClient.get('/assistance/', { params });
    return response.data;
  },

  async getRequest(id) {
    const response = await apiClient.get(`/assistance/${id}/`);
    return response.data;
  },

  async createRequest(data) {
    const response = await apiClient.post('/assistance/', data);
    return response.data;
  },

  async updateRequest(id, data) {
    const response = await apiClient.patch(`/assistance/${id}/`, data);
    return response.data;
  },

  async cancelRequest(id, reason = '') {
    const response = await apiClient.post(`/assistance/${id}/cancel/`, { reason });
    return response.data;
  },

  async completeRequest(id, data = {}) {
    const response = await apiClient.post(`/assistance/${id}/complete/`, data);
    return response.data;
  }
};

import apiClient from './client';

export const adminService = {
  async getUsers(params = {}) {
    const response = await apiClient.get('/admin/users/', { params });
    return response.data;
  },

  async getProviders(params = {}) {
    const response = await apiClient.get('/admin/providers/', { params });
    return response.data;
  },

  async getRequests(params = {}) {
    const response = await apiClient.get('/admin/requests/', { params });
    return response.data;
  },

  async getAnalytics() {
    const response = await apiClient.get('/admin/analytics/');
    return response.data;
  },

  async approveProvider(id) {
    const response = await apiClient.post(`/admin/providers/${id}/approve/`);
    return response.data;
  },

  async rejectProvider(id) {
    const response = await apiClient.post(`/admin/providers/${id}/reject/`);
    return response.data;
  }
};

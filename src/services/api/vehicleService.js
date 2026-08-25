import apiClient from './client';

export const vehicleService = {
  async getVehicles() {
    const response = await apiClient.get('/vehicles/');
    return response.data;
  },

  async getVehicle(id) {
    const response = await apiClient.get(`/vehicles/${id}/`);
    return response.data;
  },

  async createVehicle(data) {
    const response = await apiClient.post('/vehicles/', data);
    return response.data;
  },

  async updateVehicle(id, data) {
    const response = await apiClient.patch(`/vehicles/${id}/`, data);
    return response.data;
  },

  async deleteVehicle(id) {
    const response = await apiClient.delete(`/vehicles/${id}/`);
    return response.data;
  }
};

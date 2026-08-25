import apiClient from './client';

export const notificationService = {
  async getNotifications() {
    const response = await apiClient.get('/notifications/');
    return response.data;
  },

  async markAsRead(id) {
    const response = await apiClient.patch(`/notifications/${id}/read/`);
    return response.data;
  }
};

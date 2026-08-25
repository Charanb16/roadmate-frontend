import apiClient from './client';

export const reviewService = {
  async getReviews(params = {}) {
    const response = await apiClient.get('/reviews/', { params });
    return response.data;
  },

  async submitReview(data) {
    const response = await apiClient.post('/reviews/', data);
    return response.data;
  }
};

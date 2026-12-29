import apiClient from './client';

export const providerService = {
  getMe: () => apiClient.get('/providers/me/').then((r) => r.data),
  updateMe: (data) => apiClient.patch('/providers/me/', data).then((r) => r.data),
  getAvailability: () => apiClient.get('/providers/availability/').then((r) => r.data),
  setAvailability: (status, coords = {}) =>
    apiClient.patch('/providers/availability/', { status, ...coords }).then((r) => r.data),
  sendLocation: (coords) => apiClient.post('/providers/location/', coords).then((r) => r.data)
};

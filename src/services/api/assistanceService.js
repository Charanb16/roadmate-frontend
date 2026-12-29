import apiClient from './client';

const act = (id, name, body) => apiClient.post(`/assistance/${id}/${name}/`, body).then((r) => r.data);

export const assistanceService = {
  getRequests: () => apiClient.get('/assistance/').then((r) => r.data),
  createRequest: (data) => apiClient.post('/assistance/', data).then((r) => r.data),
  accept: (id) => act(id, 'accept'),
  decline: (id) => act(id, 'decline'),
  travel: (id) => act(id, 'travel'),
  arrive: (id, code) => act(id, 'arrive', { code }),
  complete: (id, parts) => act(id, 'complete', { parts }),
  paid: (id, method) => act(id, 'paid', { method }),
  received: (id) => act(id, 'received'),
  cancel: (id, reason) => act(id, 'cancel', { reason }),
  uploadPhoto(id, kind, blob) {
    const form = new FormData();
    form.append('kind', kind);
    form.append('photo', blob, `${kind.toLowerCase()}.jpg`);
    return act(id, 'photo', form);
  },
  // Photos need the login token, so they are fetched as data rather than linked.
  getPhoto: (id, kind) =>
    apiClient.get(`/assistance/${id}/photos/${kind}/`, { responseType: 'blob' }).then((r) => r.data)
};

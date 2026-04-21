import api from './api.js';

export const orderService = {
  getAll: () => api.get('/orders').then((res) => res.data),
  place: (payload) => api.post('/orders', payload).then((res) => res.data),
  updateStatus: (id, status) => api.put(`/orders/${id}/status?status=${status}`).then((res) => res.data),
  dashboard: () => api.get('/dashboard').then((res) => res.data)
};

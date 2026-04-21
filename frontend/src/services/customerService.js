import api from './api.js';

export const customerService = {
  getAll: () => api.get('/customers').then((res) => res.data),
  create: (payload) => api.post('/customers', payload).then((res) => res.data),
  update: (id, payload) => api.put(`/customers/${id}`, payload).then((res) => res.data),
  remove: (id) => api.delete(`/customers/${id}`)
};

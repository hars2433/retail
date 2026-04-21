import api from './api.js';

export const productService = {
  getAll: () => api.get('/products').then((res) => res.data),
  create: (payload) => api.post('/products', payload).then((res) => res.data),
  update: (id, payload) => api.put(`/products/${id}`, payload).then((res) => res.data),
  remove: (id) => api.delete(`/products/${id}`),
  categories: () => api.get('/categories').then((res) => res.data),
  createCategory: (payload) => api.post('/categories', payload).then((res) => res.data)
};

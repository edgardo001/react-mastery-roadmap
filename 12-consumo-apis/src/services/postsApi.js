import api from '../lib/axios';

export const postsApi = {
  getAll: (page = 1, limit = 10) =>
    api.get(`/posts?_page=${page}&_limit=${limit}`).then(r => ({ data: r.data, total: Number(r.headers['x-total-count'] || r.data.length) })),
  getById: (id) => api.get(`/posts/${id}`).then(r => r.data),
  create: (data) => api.post('/posts', data).then(r => r.data),
  update: (id, data) => api.put(`/posts/${id}`, data).then(r => r.data),
  delete: (id) => api.delete(`/posts/${id}`).then(r => r.data),
};

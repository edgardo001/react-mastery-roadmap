const api = {
  get: async (url) => {
    await new Promise(r => setTimeout(r, 200 + Math.random() * 200));
    return { data: { success: true } };
  },
  post: async (url, data) => {
    await new Promise(r => setTimeout(r, 300 + Math.random() * 200));
    return { data: { success: true, data } };
  },
  put: async (url, data) => {
    await new Promise(r => setTimeout(r, 200 + Math.random() * 200));
    return { data: { success: true, data } };
  },
  delete: async (url) => {
    await new Promise(r => setTimeout(r, 200 + Math.random() * 200));
    return { data: { success: true } };
  },
};
export default api;

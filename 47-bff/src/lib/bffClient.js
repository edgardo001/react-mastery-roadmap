import axios from 'axios';

const bffClient = axios.create({
  baseURL: '/api/bff',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

bffClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.error || error.message || 'Error en la solicitud';
    console.error('[BFF Client]', message);
    return Promise.reject(new Error(message));
  }
);

export default bffClient;

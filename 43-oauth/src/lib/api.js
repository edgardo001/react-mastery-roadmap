import { useAuth0 } from '@auth0/auth0-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

async function getAuthHeaders(getAccessTokenSilently) {
  try {
    const token = await getAccessTokenSilently();
    return {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
  } catch {
    return {
      'Content-Type': 'application/json',
    };
  }
}

async function handleResponse(response) {
  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Token expirado o inválido. Por favor inicia sesión nuevamente.');
    }
    const error = await response.text();
    throw new Error(error || `Error ${response.status}`);
  }
  return response.json();
}

export function createApi(getAccessTokenSilently) {
  return {
    async get(endpoint) {
      const headers = await getAuthHeaders(getAccessTokenSilently);
      const response = await fetch(`${API_URL}${endpoint}`, { headers });
      return handleResponse(response);
    },

    async post(endpoint, body) {
      const headers = await getAuthHeaders(getAccessTokenSilently);
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
      });
      return handleResponse(response);
    },

    async put(endpoint, body) {
      const headers = await getAuthHeaders(getAccessTokenSilently);
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(body),
      });
      return handleResponse(response);
    },

    async delete(endpoint) {
      const headers = await getAuthHeaders(getAccessTokenSilently);
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'DELETE',
        headers,
      });
      return handleResponse(response);
    },
  };
}

export function useApi() {
  const { getAccessTokenSilently } = useAuth0();
  const api = createApi(getAccessTokenSilently);

  const simulateCall = async () => {
    const token = await getAccessTokenSilently();
    return {
      success: true,
      message: 'Llamada a API simulada exitosamente',
      sentHeaders: {
        Authorization: `Bearer ${token.substring(0, 50)}...`,
        'Content-Type': 'application/json',
      },
      timestamp: new Date().toISOString(),
    };
  };

  return { api, simulateCall };
}

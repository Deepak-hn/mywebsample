const API_BASE_URL = import.meta.env.VITE_API_URL || '';

export async function apiGet(path) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
    }
  });

  if (!response.ok) {
    throw new Error('Request failed');
  }

  return response.json();
}
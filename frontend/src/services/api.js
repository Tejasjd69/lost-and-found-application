const API_BASE_URL = import.meta.env.PROD
  ? 'https://lost-and-found-application-muwv.onrender.com/api'
  : (import.meta.env.VITE_API_URL || 'http://localhost:5000/api');

// Small helper that wraps fetch, parses JSON, and throws a friendly error message
async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, options);
  } catch {
    // Network-level failure (backend down, no internet, CORS, etc.)
    throw new Error('Something went wrong. Please check your connection and try again.');
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('Something went wrong. Please try again.');
  }

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong. Please try again.');
  }

  return data;
}

export function getItems(params = {}) {
  const query = new URLSearchParams(params).toString();
  return request(`/items${query ? `?${query}` : ''}`);
}

export function getLostItems(params = {}) {
  const query = new URLSearchParams(params).toString();
  return request(`/items/lost${query ? `?${query}` : ''}`);
}

export function getFoundItems(params = {}) {
  const query = new URLSearchParams(params).toString();
  return request(`/items/found${query ? `?${query}` : ''}`);
}

export function getItemById(id) {
  return request(`/items/${id}`);
}

export function createItem(formData) {
  return request('/items', {
    method: 'POST',
    body: formData, // FormData sets its own multipart headers
  });
}

export function updateItem(id, formData) {
  return request(`/items/${id}`, {
    method: 'PUT',
    body: formData,
  });
}

export function deleteItem(id) {
  return request(`/items/${id}`, {
    method: 'DELETE',
  });
}

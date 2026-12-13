const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const json = await res.json();

  if (!res.ok) {
    const error = new Error(json.message || 'Request failed');
    error.errors = json.errors;
    throw error;
  }
  return json;
}

export const getStudents = (params = {}) => {
  const query = new URLSearchParams(params).toString();
  return request(`/students${query ? `?${query}` : ''}`);
};

export const getStudent = (id) => request(`/students/${id}`);

export const createStudent = (data) =>
  request('/students', { method: 'POST', body: JSON.stringify(data) });

export const updateStudent = (id, data) =>
  request(`/students/${id}`, { method: 'PUT', body: JSON.stringify(data) });

export const deleteStudent = (id) =>
  request(`/students/${id}`, { method: 'DELETE' });
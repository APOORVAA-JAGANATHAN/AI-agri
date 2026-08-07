const API_URL = 'http://localhost:5000/api';

const request = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  
  const headers = {
    ...options.headers,
  };

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers,
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, config);
    const data = await response.json();
    return data;
  } catch (err) {
    console.error('API service request error: ', err);
    return { success: false, message: 'Network error connecting to server.' };
  }
};

const api = {
  get: (endpoint, headers = {}) => request(endpoint, { method: 'GET', headers }),
  post: (endpoint, body, headers = {}) => {
    const isFormData = body instanceof FormData;
    return request(endpoint, { 
      method: 'POST', 
      body: isFormData ? body : JSON.stringify(body), 
      headers 
    });
  },
  put: (endpoint, body, headers = {}) => {
    const isFormData = body instanceof FormData;
    return request(endpoint, { 
      method: 'PUT', 
      body: isFormData ? body : JSON.stringify(body), 
      headers 
    });
  },
  delete: (endpoint, headers = {}) => request(endpoint, { method: 'DELETE', headers }),
};

export default api;

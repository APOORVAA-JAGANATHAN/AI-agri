import api from './api';

const cropService = {
  getAll: async () => {
    return await api.get('/crops');
  },
  
  getById: async (id) => {
    return await api.get(`/crops/${id}`);
  },
  
  getExports: async () => {
    return await api.get('/crops/exports');
  },
  
  getImports: async () => {
    return await api.get('/crops/imports');
  },
  
  getFertilizerRecommendation: async (data) => {
    if (data instanceof FormData) {
      return await api.post('/fertilizers/recommend', data);
    }
    if (typeof data === 'object') {
      return await api.post('/fertilizers/recommend', data);
    }
    // Fallback signature
    return await api.post('/fertilizers/recommend', { crop: data });
  }
};

export default cropService;

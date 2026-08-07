import api from './api';

const predictionService = {
  recommendCrops: async (params) => {
    return await api.post('/predictions/recommend-crops', params);
  },

  savePrediction: async (data) => {
    return await api.post('/predictions/save', data);
  },

  getHistory: async () => {
    return await api.get('/farmers/history');
  },

  detectDisease: async (formData) => {
    return await api.post('/disease/detect', formData);
  },

  getNews: async () => {
    return await api.get('/reports/news');
  },

  getSchemes: async () => {
    return await api.get('/reports/schemes');
  },

  getTransport: async () => {
    return await api.get('/reports/transport');
  },

  getColdStorage: async () => {
    return await api.get('/reports/cold-storage');
  },

  getBanking: async () => {
    return await api.get('/reports/banking');
  },

  getOrders: async () => {
    return await api.get('/reports/orders');
  },

  createOrder: async (orderData) => {
    return await api.post('/reports/orders', orderData);
  },

  getNotifications: async () => {
    return await api.get('/reports/notifications');
  },

  getAdminAnalytics: async () => {
    return await api.get('/reports/admin/analytics');
  },

  chatbotChat: async (message, sessionId, language) => {
    return await api.post('/reports/chatbot', { message, sessionId, language });
  },

  voiceCommand: async (text, language) => {
    return await api.post('/reports/voice', { text, language });
  }
};

export default predictionService;

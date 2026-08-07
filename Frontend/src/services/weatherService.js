import api from './api';

const weatherService = {
  getByDistrict: async (name) => {
    return await api.get(`/weather/district/${name}`);
  },
  
  getAll: async () => {
    return await api.get('/weather');
  }
};

export default weatherService;

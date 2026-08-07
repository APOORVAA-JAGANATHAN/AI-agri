import api from './api';

const adminService = {
  getDashboardOverview: async () => {
    return await api.get('/admin/dashboard');
  },

  getUsers: async (role = 'All', search = '') => {
    return await api.get(`/admin/users?role=${encodeURIComponent(role)}&search=${encodeURIComponent(search)}`);
  },

  updateUser: async (id, data) => {
    return await api.put(`/admin/users/${id}`, data);
  },

  toggleUserStatus: async (id, status) => {
    return await api.put(`/admin/users/${id}/status`, { status });
  },

  deleteUser: async (id) => {
    return await api.delete(`/admin/users/${id}`);
  },

  getFarmers: async () => {
    return await api.get('/admin/farmers');
  },

  getOfficers: async () => {
    return await api.get('/admin/officers');
  },

  createOfficer: async (data) => {
    return await api.post('/admin/officers', data);
  },

  verifyOfficer: async (id, verification_status) => {
    return await api.put(`/admin/officers/${id}/verify`, { verification_status });
  },

  getAiRequests: async (type = 'All') => {
    return await api.get(`/admin/ai-requests?type=${encodeURIComponent(type)}`);
  },

  getSales: async (farmerName = '', buyerName = '', cropCategory = 'All') => {
    return await api.get(`/admin/sales?farmerName=${encodeURIComponent(farmerName)}&buyerName=${encodeURIComponent(buyerName)}&cropCategory=${encodeURIComponent(cropCategory)}`);
  },

  createTransaction: async (data) => {
    return await api.post('/admin/sales', data);
  },

  getCrops: async () => {
    return await api.get('/admin/crops');
  },

  createCrop: async (data) => {
    return await api.post('/admin/crops', data);
  },

  deleteCrop: async (id) => {
    return await api.delete(`/admin/crops/${id}`);
  },

  getMarketPrices: async () => {
    return await api.get('/admin/prices');
  },

  createMarketPrice: async (data) => {
    return await api.post('/admin/prices', data);
  }
};

export default adminService;

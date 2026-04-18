import api from './axiosInstance.js';

export const fetchStats = async () => {
  const { data } = await api.get('/admin/stats');
  return data;
};

export const fetchUsers = async (params = {}) => {
  const { data } = await api.get('/admin/users', { params });
  return data;
};

export const updateUserRole = async (id, role) => {
  const { data } = await api.patch(`/admin/users/${id}/role`, { role });
  return data;
};

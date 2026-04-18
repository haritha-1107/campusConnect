import api from './axiosInstance.js';

export const fetchAnnouncements = async (params = {}) => {
  const { data } = await api.get('/announcements', { params });
  return data;
};

export const createAnnouncement = async (payload) => {
  const { data } = await api.post('/announcements', payload);
  return data;
};

export const deleteAnnouncement = async (id) => {
  const { data } = await api.delete(`/announcements/${id}`);
  return data;
};

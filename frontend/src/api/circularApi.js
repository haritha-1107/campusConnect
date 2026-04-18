import api from './axiosInstance.js';

export const fetchCirculars = async (params = {}) => {
  const { data } = await api.get('/circulars', { params });
  return data;
};

export const createCircular = async (payload) => {
  const { data } = await api.post('/circulars', payload);
  return data;
};

export const updateCircular = async (id, payload) => {
  const { data } = await api.put(`/circulars/${id}`, payload);
  return data;
};

export const deleteCircular = async (id) => {
  const { data } = await api.delete(`/circulars/${id}`);
  return data;
};

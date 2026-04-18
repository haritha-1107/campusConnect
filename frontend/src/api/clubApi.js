import api from './axiosInstance.js';

export const fetchClubs = async () => {
  const { data } = await api.get('/clubs');
  return data;
};

export const getClub = async (id) => {
  const { data } = await api.get(`/clubs/${id}`);
  return data;
};

export const createClub = async (payload) => {
  const { data } = await api.post('/clubs', payload);
  return data;
};

export const joinClub = async (id, details) => {
  const body = details ? { details } : undefined;
  const { data } = await api.post(`/clubs/${id}/join`, body);
  return data;
};

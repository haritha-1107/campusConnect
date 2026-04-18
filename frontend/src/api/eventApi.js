import api from './axiosInstance.js';

export const fetchEvents = async (params = {}) => {
  const { data } = await api.get('/events', { params });
  return data;
};

export const createEvent = async (payload) => {
  const { data } = await api.post('/events', payload);
  return data;
};

export const registerEvent = async (id, details) => {
  const body = details ? { details } : undefined;
  const { data } = await api.post(`/events/${id}/register`, body);
  return data;
};

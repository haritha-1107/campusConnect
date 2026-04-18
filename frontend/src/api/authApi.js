import api from './axiosInstance.js';

export const loginApi = async (email, password) => {
  const { data } = await api.post('/auth/login', { email, password });
  return data;
};

export const registerApi = async (payload) => {
  const { data } = await api.post('/auth/register', payload);
  return data;
};

export const meApi = async () => {
  const { data } = await api.get('/auth/me');
  return data;
};

export const updateProfileApi = async (payload) => {
  const { data } = await api.put('/auth/me', payload);
  return data;
};

export const myRegistrationsApi = async () => {
  const { data } = await api.get('/auth/me/registrations');
  return data;
};

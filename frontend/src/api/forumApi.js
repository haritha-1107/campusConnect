import api from './axiosInstance.js';

export const fetchPosts = async (params = {}) => {
  const { data } = await api.get('/forum/posts', { params });
  return data;
};

export const createPost = async (payload) => {
  const { data } = await api.post('/forum/posts', payload);
  return data;
};

export const deletePost = async (id) => {
  const { data } = await api.delete(`/forum/posts/${id}`);
  return data;
};

export const fetchComments = async (postId) => {
  const { data } = await api.get(`/forum/posts/${postId}/comments`);
  return data;
};

export const addComment = async (postId, payload) => {
  const { data } = await api.post(`/forum/posts/${postId}/comments`, payload);
  return data;
};

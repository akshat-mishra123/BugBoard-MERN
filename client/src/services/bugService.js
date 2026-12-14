
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export const getBugs = (params = {}) =>
  API.get('/bugs', { params });

export const getBugStats = () =>
  API.get('/bugs/stats');

export const getBugById = (id) =>
  API.get(`/bugs/${id}`);

export const createBug = (bugData) =>
  API.post('/bugs', bugData);

export const updateBug = (id, bugData) =>
  API.put(`/bugs/${id}`, bugData);

export const deleteBug = (id) =>
  API.delete(`/bugs/${id}`);

export const getComments = (id) =>
  API.get(`/bugs/${id}/comments`);

export const addComment = (id, commentData) =>
  API.post(`/bugs/${id}/comments`, commentData);

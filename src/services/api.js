import axios from 'axios';
import { mockApi } from './mockStorage';

const isProduction = import.meta.env.PROD;

const api = axios.create({
  baseURL: 'http://localhost:3001',
});

// Helper to switch between Real API and Mock API
const request = (method, url, data) => {
  if (isProduction) {
    return mockApi[method](url, data);
  }
  return api[method](url, data);
};

export const getUsers = () => request('get', '/users');
export const getUser = (id) => request('get', `/users/${id}`);
export const createUser = (user) => request('post', '/users', user);
export const updateUser = (id, user) => request('put', `/users/${id}`, user);
export const deleteUser = (id) => request('delete', `/users/${id}`);

export default api;

// axiosInstance.js
import axios from 'axios';
import qs from 'qs';

const API_BASE =
  import.meta.env.VITE_API_URL ||
  'https://backend-three-smoky-49.vercel.app/api';

export const axiosInstance = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  paramsSerializer: (params) => qs.stringify(params, { arrayFormat: 'repeat' }),
});

axiosInstance.interceptors.request.use((config) => {
  const token = window.localStorage.getItem('homelyhub_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

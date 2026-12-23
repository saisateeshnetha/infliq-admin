import axios from 'axios';
import { mockAxiosAdapter } from './mockBackendAdapter';

const API_URL = import.meta.env.VITE_API_URL || '';

const axiosApi = axios.create({
  baseURL: API_URL,
  adapter: API_URL ? undefined : mockAxiosAdapter,
});

axiosApi.interceptors.request.use((config) => {
  try {
    const raw = localStorage.getItem('authUser');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.accessToken) {
        config.headers.Authorization = `Bearer ${parsed.accessToken}`;
      }
    }
  } catch {
    // ignore
  }
  return config;
});

axiosApi.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export async function get(url, config = {}) {
  return axiosApi.get(url, { ...config }).then((response) => response.data);
}

export async function post(url, data, config = {}) {
  return axiosApi.post(url, data, { ...config }).then((response) => response.data);
}

export async function put(url, data, config = {}) {
  return axiosApi.put(url, data, { ...config }).then((response) => response.data);
}

export async function patch(url, data, config = {}) {
  return axiosApi.patch(url, data, { ...config }).then((response) => response.data);
}

export async function del(url, config = {}) {
  return axiosApi.delete(url, { ...config }).then((response) => response.data);
}

import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'https://16.112.220.169.sslip.io';

const axiosApi = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

function readStoredToken() {
  try {
    const parsed = JSON.parse(localStorage.getItem('authUser') || 'null');
    return parsed?.accessToken || parsed?.token || null;
  } catch {
    return null;
  }
}

// The store registers here so an expired token signs the admin out
let sessionExpiredHandler = null;
export function onSessionExpired(handler) {
  sessionExpiredHandler = handler;
}

axiosApi.interceptors.request.use((config) => {
  const token = readStoredToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosApi.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const reqUrl = error?.config?.url || '';
    const isAuthEndpoint =
      reqUrl.includes('/api/admin/login') ||
      reqUrl.includes('/api/admin/register') ||
      reqUrl.includes('/api/admin/bootstrap') ||
      reqUrl.includes('/api/admin/unlock');
    if (status === 401 && !isAuthEndpoint) {
      // Ignore a late 401 from an older token if the admin has signed in again since
      const sentAuth = error.config?.headers?.Authorization;
      const token = readStoredToken();
      if (!token || sentAuth === `Bearer ${token}`) {
        localStorage.removeItem('authUser');
        sessionExpiredHandler?.();
      }
    }
    return Promise.reject(error);
  }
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

export default axiosApi;

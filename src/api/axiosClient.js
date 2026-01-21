import axios from 'axios';

// Use the local dev proxy: requests will be made to /api/api/... and
// the dev server proxy will strip the first /api and forward to the remote backend.
const BASE_URL = '/api/api/users/';

const axiosClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  // ensure axios sends cookies if ever needed (optional)
  withCredentials: false,
});

axiosClient.interceptors.request.use(
  (config) => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (e) {
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosClient.interceptors.response.use(
  (response) => {
    try {
      const isProd = process.env.NODE_ENV === 'production';
      if (!isProd && typeof window !== 'undefined') {
  
        console.debug('[API Response]', response);
      }
    } catch (e) {
    }
    return response;
  },
  (error) => {
    if (error.response) {
      const err = new Error(
        error.response.data?.message || error.response.statusText || 'Request failed'
      );
      err.status = error.response.status;
      err.data = error.response.data;
      if (process.env.NODE_ENV !== 'production' && typeof window !== 'undefined') {

        console.error('[API Error]', error.response);
      }
      return Promise.reject(err);
    }
    return Promise.reject(error);
  }
);

export default axiosClient;

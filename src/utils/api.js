import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
});

// Request interceptor
API.interceptors.request.use(config => {
  const token = localStorage.getItem('gv_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response interceptor
API.interceptors.response.use(
  res => res.data,
  err => {
    const message = err.response?.data?.message || 'Something went wrong. Please try again.';
    return Promise.reject(new Error(message));
  }
);

export const noticesAPI = {
  getAll: (params) => API.get('/notices', { params }),
  getById: (id) => API.get(`/notices/${id}`),
};

export const eventsAPI = {
  getAll: (params) => API.get('/events', { params }),
  getById: (id) => API.get(`/events/${id}`),
};

export const newsAPI = {
  getAll: (params) => API.get('/news', { params }),
  getById: (id) => API.get(`/news/${id}`),
};

export const galleryAPI = {
  getAll: (params) => API.get('/gallery', { params }),
};

export const testimonialsAPI = {
  getAll: () => API.get('/testimonials'),
};

export const facultyAPI = {
  getAll: (params) => API.get('/faculty', { params }),
};

export const contactAPI = {
  send: (data) => API.post('/contact', data),
};

export const admissionsAPI = {
  apply: (data) => API.post('/admissions/apply', data),
  track: (id) => API.get(`/admissions/track/${id}`),
};

export const authAPI = {
  login: (data) => API.post('/auth/login', data),
  logout: () => API.post('/auth/logout'),
  getDemoCredentials: () => API.get('/auth/demo-credentials'),
};

export default API;

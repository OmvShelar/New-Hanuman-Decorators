import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 30000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      'An unexpected error occurred.';
    return Promise.reject(new Error(message));
  }
);

export const publicApi = {
  getBootstrap: () => api.get('/public/bootstrap').then((r) => r.data.data),
  getHomepage: () => api.get('/public/homepage').then((r) => r.data.data),
  getAbout: () => api.get('/public/about').then((r) => r.data.data),
  getServices: (category) =>
    api.get('/public/services', { params: category ? { category } : {} }).then((r) => r.data.data),
  getServiceBySlug: (slug) => api.get(`/public/services/${slug}`).then((r) => r.data.data),
  getProjects: (category) =>
    api.get('/public/projects', { params: category ? { category } : {} }).then((r) => r.data.data),
  getProjectBySlug: (slug) => api.get(`/public/projects/${slug}`).then((r) => r.data.data),
  getGallery: (category) =>
    api.get('/public/gallery', { params: category ? { category } : {} }).then((r) => r.data.data),
  getTestimonials: () => api.get('/public/testimonials').then((r) => r.data.data),
  getFAQs: () => api.get('/public/faqs').then((r) => r.data.data),
  submitEnquiry: (payload) => api.post('/public/enquiries', payload).then((r) => r.data),
};

export const adminApi = {
  // Auth
  login: (payload) => api.post('/admin/auth/login', payload).then((r) => r.data.data),
  logout: () => api.post('/admin/auth/logout').then((r) => r.data),
  getMe: () => api.get('/admin/auth/me').then((r) => r.data.data),
  changePassword: (payload) => api.put('/admin/auth/change-password', payload).then((r) => r.data),
  forgotPassword: (payload) => api.post('/admin/auth/forgot-password', payload).then((r) => r.data),
  resetPassword: (token, payload) =>
    api.post(`/admin/auth/reset-password/${token}`, payload).then((r) => r.data),

  // Dashboard
  getDashboard: () => api.get('/admin/dashboard').then((r) => r.data.data),

  // Homepage / About / Settings
  getHomepage: () => api.get('/admin/homepage').then((r) => r.data.data),
  updateHomepage: (payload) => api.put('/admin/homepage', payload).then((r) => r.data.data),
  getAbout: () => api.get('/admin/about').then((r) => r.data.data),
  updateAbout: (payload) => api.put('/admin/about', payload).then((r) => r.data.data),
  getSettings: () => api.get('/admin/settings').then((r) => r.data.data),
  updateSettings: (payload) => api.put('/admin/settings', payload).then((r) => r.data.data),

  // Media
  uploadSingle: (file, folder = 'general', onUploadProgress) => {
    const fd = new FormData();
    fd.append('folder', folder);
    fd.append('file', file);
    return api
      .post('/admin/media/upload', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress,
      })
      .then((r) => r.data.data);
  },
  uploadMultiple: (files, folder = 'gallery', onUploadProgress) => {
    const fd = new FormData();
    fd.append('folder', folder);
    Array.from(files).forEach((f) => fd.append('files', f));
    return api
      .post('/admin/media/upload-multiple', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress,
      })
      .then((r) => r.data.data);
  },
  deleteMedia: (publicId) => api.delete('/admin/media', { data: { publicId } }).then((r) => r.data),

  // Services
  listServices: () => api.get('/admin/services').then((r) => r.data.data),
  createService: (payload) => api.post('/admin/services', payload).then((r) => r.data.data),
  updateService: (id, payload) => api.put(`/admin/services/${id}`, payload).then((r) => r.data.data),
  deleteService: (id) => api.delete(`/admin/services/${id}`).then((r) => r.data),
  reorderServices: (orderedIds) =>
    api.patch('/admin/services/reorder', { orderedIds }).then((r) => r.data.data),

  // Projects
  listProjects: () => api.get('/admin/projects').then((r) => r.data.data),
  createProject: (payload) => api.post('/admin/projects', payload).then((r) => r.data.data),
  updateProject: (id, payload) => api.put(`/admin/projects/${id}`, payload).then((r) => r.data.data),
  deleteProject: (id) => api.delete(`/admin/projects/${id}`).then((r) => r.data),
  reorderProjects: (orderedIds) =>
    api.patch('/admin/projects/reorder', { orderedIds }).then((r) => r.data.data),

  // Gallery
  listGallery: (params) => api.get('/admin/gallery', { params }).then((r) => r.data.data),
  createGallery: (payload) => api.post('/admin/gallery', payload).then((r) => r.data.data),
  createGalleryBulk: (items) => api.post('/admin/gallery/bulk', { items }).then((r) => r.data.data),
  updateGallery: (id, payload) => api.put(`/admin/gallery/${id}`, payload).then((r) => r.data.data),
  deleteGallery: (id) => api.delete(`/admin/gallery/${id}`).then((r) => r.data),
  bulkDeleteGallery: (ids) => api.post('/admin/gallery/bulk-delete', { ids }).then((r) => r.data),
  reorderGallery: (orderedIds) =>
    api.patch('/admin/gallery/reorder', { orderedIds }).then((r) => r.data.data),

  // Testimonials
  listTestimonials: () => api.get('/admin/testimonials').then((r) => r.data.data),
  createTestimonial: (payload) => api.post('/admin/testimonials', payload).then((r) => r.data.data),
  updateTestimonial: (id, payload) =>
    api.put(`/admin/testimonials/${id}`, payload).then((r) => r.data.data),
  deleteTestimonial: (id) => api.delete(`/admin/testimonials/${id}`).then((r) => r.data),

  // Enquiries
  listEnquiries: (params) => api.get('/admin/enquiries', { params }).then((r) => r.data.data),
  updateEnquiry: (id, payload) =>
    api.patch(`/admin/enquiries/${id}`, payload).then((r) => r.data.data),
  deleteEnquiry: (id) => api.delete(`/admin/enquiries/${id}`).then((r) => r.data),
  exportEnquiriesCsvUrl: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return `${API_BASE_URL}/admin/enquiries/export${qs ? `?${qs}` : ''}`;
  },

  // FAQs
  listFAQs: () => api.get('/admin/faqs').then((r) => r.data.data),
  createFAQ: (payload) => api.post('/admin/faqs', payload).then((r) => r.data.data),
  updateFAQ: (id, payload) => api.put(`/admin/faqs/${id}`, payload).then((r) => r.data.data),
  deleteFAQ: (id) => api.delete(`/admin/faqs/${id}`).then((r) => r.data),
  reorderFAQs: (orderedIds) =>
    api.patch('/admin/faqs/reorder', { orderedIds }).then((r) => r.data.data),

  // Navigation
  listNavigation: () => api.get('/admin/navigation').then((r) => r.data.data),
  createNavigation: (payload) => api.post('/admin/navigation', payload).then((r) => r.data.data),
  updateNavigation: (id, payload) =>
    api.put(`/admin/navigation/${id}`, payload).then((r) => r.data.data),
  deleteNavigation: (id) => api.delete(`/admin/navigation/${id}`).then((r) => r.data),
  reorderNavigation: (orderedIds) =>
    api.patch('/admin/navigation/reorder', { orderedIds }).then((r) => r.data.data),

  // SEO
  listSEO: () => api.get('/admin/seo').then((r) => r.data.data),
  upsertSEO: (pageKey, payload) =>
    api.put(`/admin/seo/${pageKey}`, payload).then((r) => r.data.data),
};

import axios from 'axios';
import { localStore } from '../data/localStore';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';
const USE_REMOTE_BACKEND =
  Boolean(import.meta.env.VITE_API_BASE_URL) ||
  import.meta.env.VITE_ENABLE_REMOTE_API === 'true';

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 6000,
});

api.interceptors.response.use(
  (response) => {
    if (
      typeof response?.data !== 'object' ||
      response.data === null ||
      (!('data' in response.data) && !(response.data instanceof Blob))
    ) {
      return Promise.reject(new Error('Invalid API response'));
    }
    return response;
  },
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      'An unexpected error occurred.';
    return Promise.reject(new Error(message));
  }
);

async function resolveWithFallback(remoteFn, localFn) {
  if (!USE_REMOTE_BACKEND) {
    return localFn();
  }
  try {
    return await remoteFn();
  } catch (err) {
    // Only fall back to localStore on connectivity / server-unavailable errors, not validation 4xx
    const msg = err?.message || '';
    if (
      !msg ||
      msg.includes('Network Error') ||
      msg.includes('timeout') ||
      msg.includes('Invalid API response') ||
      msg.includes('Request failed with status code 5') ||
      msg.includes('Request failed with status code 404')
    ) {
      return localFn();
    }
    throw err;
  }
}

export const publicApi = {
  getBootstrap: () =>
    resolveWithFallback(
      () => api.get('/public/bootstrap').then((r) => r.data.data),
      () => localStore.getBootstrap()
    ),
  getHomepage: () =>
    resolveWithFallback(
      () => api.get('/public/homepage').then((r) => r.data.data),
      () => localStore.getHomepage()
    ),
  getAbout: () =>
    resolveWithFallback(
      () => api.get('/public/about').then((r) => r.data.data),
      () => localStore.getAbout()
    ),
  getServices: (category) =>
    resolveWithFallback(
      () =>
        api
          .get('/public/services', { params: category ? { category } : {} })
          .then((r) => r.data.data),
      () => localStore.getServices(category)
    ),
  getServiceBySlug: (slug) =>
    resolveWithFallback(
      () => api.get(`/public/services/${slug}`).then((r) => r.data.data),
      () => localStore.getServiceBySlug(slug)
    ),
  getProjects: (category) =>
    resolveWithFallback(
      () =>
        api
          .get('/public/projects', { params: category ? { category } : {} })
          .then((r) => r.data.data),
      () => localStore.getProjects(category)
    ),
  getProjectBySlug: (slug) =>
    resolveWithFallback(
      () => api.get(`/public/projects/${slug}`).then((r) => r.data.data),
      () => localStore.getProjectBySlug(slug)
    ),
  getGallery: (category) =>
    resolveWithFallback(
      () =>
        api
          .get('/public/gallery', { params: category ? { category } : {} })
          .then((r) => r.data.data),
      () => localStore.getGallery(category)
    ),
  getTestimonials: () =>
    resolveWithFallback(
      () => api.get('/public/testimonials').then((r) => r.data.data),
      () => localStore.getTestimonials()
    ),
  getFAQs: () =>
    resolveWithFallback(
      () => api.get('/public/faqs').then((r) => r.data.data),
      () => localStore.getFAQs()
    ),
  submitEnquiry: (payload) =>
    resolveWithFallback(
      () => api.post('/public/enquiries', payload).then((r) => r.data),
      () => localStore.submitEnquiry(payload)
    ),
};

export const adminApi = {
  isLocalMode: () => !USE_REMOTE_BACKEND,

  // Auth
  login: (payload) =>
    resolveWithFallback(
      () => api.post('/admin/auth/login', payload).then((r) => r.data.data),
      () => localStore.login(payload)
    ),
  logout: () =>
    resolveWithFallback(
      () => api.post('/admin/auth/logout').then((r) => r.data),
      () => localStore.logout()
    ),
  getMe: () =>
    resolveWithFallback(
      () => api.get('/admin/auth/me').then((r) => r.data.data),
      () => localStore.getMe()
    ),
  changePassword: (payload) =>
    resolveWithFallback(
      () => api.put('/admin/auth/change-password', payload).then((r) => r.data),
      () => localStore.changePassword(payload)
    ),
  forgotPassword: (payload) =>
    resolveWithFallback(
      () => api.post('/admin/auth/forgot-password', payload).then((r) => r.data),
      () => localStore.forgotPassword(payload)
    ),
  resetPassword: (token, payload) =>
    resolveWithFallback(
      () => api.post(`/admin/auth/reset-password/${token}`, payload).then((r) => r.data),
      () => localStore.resetPassword(token, payload)
    ),

  // Dashboard
  getDashboard: () =>
    resolveWithFallback(
      () => api.get('/admin/dashboard').then((r) => r.data.data),
      () => localStore.getDashboard()
    ),

  // Homepage / About / Settings
  getHomepage: () =>
    resolveWithFallback(
      () => api.get('/admin/homepage').then((r) => r.data.data),
      () => localStore.getAdminHomepage()
    ),
  updateHomepage: (payload) =>
    resolveWithFallback(
      () => api.put('/admin/homepage', payload).then((r) => r.data.data),
      () => localStore.updateHomepage(payload)
    ),
  getAbout: () =>
    resolveWithFallback(
      () => api.get('/admin/about').then((r) => r.data.data),
      () => localStore.getAdminAbout()
    ),
  updateAbout: (payload) =>
    resolveWithFallback(
      () => api.put('/admin/about', payload).then((r) => r.data.data),
      () => localStore.updateAbout(payload)
    ),
  getSettings: () =>
    resolveWithFallback(
      () => api.get('/admin/settings').then((r) => r.data.data),
      () => localStore.getSettings()
    ),
  updateSettings: (payload) =>
    resolveWithFallback(
      () => api.put('/admin/settings', payload).then((r) => r.data.data),
      () => localStore.updateSettings(payload)
    ),

  // Media
  uploadSingle: (file, folder = 'general', onUploadProgress) =>
    resolveWithFallback(
      () => {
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
      () => localStore.uploadSingle(file)
    ),
  uploadMultiple: (files, folder = 'gallery', onUploadProgress) =>
    resolveWithFallback(
      () => {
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
      () => localStore.uploadMultiple(files)
    ),
  deleteMedia: (publicId) =>
    resolveWithFallback(
      () => api.delete('/admin/media', { data: { publicId } }).then((r) => r.data),
      () => localStore.deleteMedia(publicId)
    ),

  // Services
  listServices: () =>
    resolveWithFallback(
      () => api.get('/admin/services').then((r) => r.data.data),
      () => localStore.listServices()
    ),
  createService: (payload) =>
    resolveWithFallback(
      () => api.post('/admin/services', payload).then((r) => r.data.data),
      () => localStore.createService(payload)
    ),
  updateService: (id, payload) =>
    resolveWithFallback(
      () => api.put(`/admin/services/${id}`, payload).then((r) => r.data.data),
      () => localStore.updateService(id, payload)
    ),
  deleteService: (id) =>
    resolveWithFallback(
      () => api.delete(`/admin/services/${id}`).then((r) => r.data),
      () => localStore.deleteService(id)
    ),
  reorderServices: (orderedIds) =>
    resolveWithFallback(
      () => api.patch('/admin/services/reorder', { orderedIds }).then((r) => r.data.data),
      () => localStore.reorderServices(orderedIds)
    ),

  // Projects
  listProjects: () =>
    resolveWithFallback(
      () => api.get('/admin/projects').then((r) => r.data.data),
      () => localStore.listProjects()
    ),
  createProject: (payload) =>
    resolveWithFallback(
      () => api.post('/admin/projects', payload).then((r) => r.data.data),
      () => localStore.createProject(payload)
    ),
  updateProject: (id, payload) =>
    resolveWithFallback(
      () => api.put(`/admin/projects/${id}`, payload).then((r) => r.data.data),
      () => localStore.updateProject(id, payload)
    ),
  deleteProject: (id) =>
    resolveWithFallback(
      () => api.delete(`/admin/projects/${id}`).then((r) => r.data),
      () => localStore.deleteProject(id)
    ),
  reorderProjects: (orderedIds) =>
    resolveWithFallback(
      () => api.patch('/admin/projects/reorder', { orderedIds }).then((r) => r.data.data),
      () => localStore.reorderProjects(orderedIds)
    ),

  // Gallery
  listGallery: (params) =>
    resolveWithFallback(
      () => api.get('/admin/gallery', { params }).then((r) => r.data.data),
      () => localStore.listGallery(params)
    ),
  createGallery: (payload) =>
    resolveWithFallback(
      () => api.post('/admin/gallery', payload).then((r) => r.data.data),
      () => localStore.createGallery(payload)
    ),
  createGalleryBulk: (items) =>
    resolveWithFallback(
      () => api.post('/admin/gallery/bulk', { items }).then((r) => r.data.data),
      () => localStore.createGalleryBulk(items)
    ),
  updateGallery: (id, payload) =>
    resolveWithFallback(
      () => api.put(`/admin/gallery/${id}`, payload).then((r) => r.data.data),
      () => localStore.updateGallery(id, payload)
    ),
  deleteGallery: (id) =>
    resolveWithFallback(
      () => api.delete(`/admin/gallery/${id}`).then((r) => r.data),
      () => localStore.deleteGallery(id)
    ),
  bulkDeleteGallery: (ids) =>
    resolveWithFallback(
      () => api.post('/admin/gallery/bulk-delete', { ids }).then((r) => r.data),
      () => localStore.bulkDeleteGallery(ids)
    ),
  reorderGallery: (orderedIds) =>
    resolveWithFallback(
      () => api.patch('/admin/gallery/reorder', { orderedIds }).then((r) => r.data.data),
      () => localStore.reorderGallery(orderedIds)
    ),

  // Testimonials
  listTestimonials: () =>
    resolveWithFallback(
      () => api.get('/admin/testimonials').then((r) => r.data.data),
      () => localStore.listTestimonials()
    ),
  createTestimonial: (payload) =>
    resolveWithFallback(
      () => api.post('/admin/testimonials', payload).then((r) => r.data.data),
      () => localStore.createTestimonial(payload)
    ),
  updateTestimonial: (id, payload) =>
    resolveWithFallback(
      () => api.put(`/admin/testimonials/${id}`, payload).then((r) => r.data.data),
      () => localStore.updateTestimonial(id, payload)
    ),
  deleteTestimonial: (id) =>
    resolveWithFallback(
      () => api.delete(`/admin/testimonials/${id}`).then((r) => r.data),
      () => localStore.deleteTestimonial(id)
    ),

  // Enquiries
  listEnquiries: (params) =>
    resolveWithFallback(
      () => api.get('/admin/enquiries', { params }).then((r) => r.data.data),
      () => localStore.listEnquiries(params)
    ),
  updateEnquiry: (id, payload) =>
    resolveWithFallback(
      () => api.patch(`/admin/enquiries/${id}`, payload).then((r) => r.data.data),
      () => localStore.updateEnquiry(id, payload)
    ),
  deleteEnquiry: (id) =>
    resolveWithFallback(
      () => api.delete(`/admin/enquiries/${id}`).then((r) => r.data),
      () => localStore.deleteEnquiry(id)
    ),
  exportEnquiriesCsv: (params = {}) =>
    resolveWithFallback(
      () =>
        api
          .get('/admin/enquiries/export', { params, responseType: 'blob' })
          .then((r) => r.data),
      () => localStore.exportEnquiriesCsv(params)
    ),
  exportEnquiriesCsvUrl: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return `${API_BASE_URL}/admin/enquiries/export${qs ? `?${qs}` : ''}`;
  },

  // FAQs
  listFAQs: () =>
    resolveWithFallback(
      () => api.get('/admin/faqs').then((r) => r.data.data),
      () => localStore.listFAQs()
    ),
  createFAQ: (payload) =>
    resolveWithFallback(
      () => api.post('/admin/faqs', payload).then((r) => r.data.data),
      () => localStore.createFAQ(payload)
    ),
  updateFAQ: (id, payload) =>
    resolveWithFallback(
      () => api.put(`/admin/faqs/${id}`, payload).then((r) => r.data.data),
      () => localStore.updateFAQ(id, payload)
    ),
  deleteFAQ: (id) =>
    resolveWithFallback(
      () => api.delete(`/admin/faqs/${id}`).then((r) => r.data),
      () => localStore.deleteFAQ(id)
    ),
  reorderFAQs: (orderedIds) =>
    resolveWithFallback(
      () => api.patch('/admin/faqs/reorder', { orderedIds }).then((r) => r.data.data),
      () => localStore.reorderFAQs(orderedIds)
    ),

  // Navigation
  listNavigation: () =>
    resolveWithFallback(
      () => api.get('/admin/navigation').then((r) => r.data.data),
      () => localStore.listNavigation()
    ),
  createNavigation: (payload) =>
    resolveWithFallback(
      () => api.post('/admin/navigation', payload).then((r) => r.data.data),
      () => localStore.createNavigation(payload)
    ),
  updateNavigation: (id, payload) =>
    resolveWithFallback(
      () => api.put(`/admin/navigation/${id}`, payload).then((r) => r.data.data),
      () => localStore.updateNavigation(id, payload)
    ),
  deleteNavigation: (id) =>
    resolveWithFallback(
      () => api.delete(`/admin/navigation/${id}`).then((r) => r.data),
      () => localStore.deleteNavigation(id)
    ),
  reorderNavigation: (orderedIds) =>
    resolveWithFallback(
      () => api.patch('/admin/navigation/reorder', { orderedIds }).then((r) => r.data.data),
      () => localStore.reorderNavigation(orderedIds)
    ),

  // SEO
  listSEO: () =>
    resolveWithFallback(
      () => api.get('/admin/seo').then((r) => r.data.data),
      () => localStore.listSEO()
    ),
  upsertSEO: (pageKey, payload) =>
    resolveWithFallback(
      () => api.put(`/admin/seo/${pageKey}`, payload).then((r) => r.data.data),
      () => localStore.upsertSEO(pageKey, payload)
    ),
};

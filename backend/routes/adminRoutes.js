const express = require('express');
const { protectAdmin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const validateRequest = require('../middleware/validateRequest');
const {
  serviceSchema,
  projectSchema,
  galleryCreateSchema,
  testimonialSchema,
  faqSchema,
  navigationSchema,
  enquiryUpdateSchema,
} = require('../utils/validators');

const contentCtrl = require('../controllers/adminContentController');
const catalogCtrl = require('../controllers/adminCatalogController');
const enquiryCtrl = require('../controllers/adminEnquiryController');
const mediaCtrl = require('../controllers/mediaController');

const router = express.Router();

// All routes below strictly require authenticated owner admin
router.use(protectAdmin);

// Dashboard
router.get('/dashboard', contentCtrl.getDashboardStats);

// Homepage & About & Settings
router.get('/homepage', contentCtrl.getHomepageContent);
router.put('/homepage', contentCtrl.updateHomepageContent);

router.get('/about', contentCtrl.getAboutContent);
router.put('/about', contentCtrl.updateAboutContent);

router.get('/settings', contentCtrl.getSiteSettings);
router.put('/settings', contentCtrl.updateSiteSettings);

// Media Uploads (Cloudinary / Local Dev)
router.post('/media/upload', upload.single('file'), mediaCtrl.uploadSingle);
router.post('/media/upload-multiple', upload.array('files', 15), mediaCtrl.uploadMultiple);
router.delete('/media', mediaCtrl.removeMedia);

// Services
router.get('/services', catalogCtrl.listServices);
router.post('/services', validateRequest(serviceSchema), catalogCtrl.createService);
router.patch('/services/reorder', catalogCtrl.reorderServices);
router.put('/services/:id', validateRequest(serviceSchema.partial()), catalogCtrl.updateService);
router.delete('/services/:id', catalogCtrl.deleteService);

// Projects
router.get('/projects', catalogCtrl.listProjects);
router.post('/projects', validateRequest(projectSchema), catalogCtrl.createProject);
router.patch('/projects/reorder', catalogCtrl.reorderProjects);
router.put('/projects/:id', validateRequest(projectSchema.partial()), catalogCtrl.updateProject);
router.delete('/projects/:id', catalogCtrl.deleteProject);

// Gallery
router.get('/gallery', catalogCtrl.listGallery);
router.post('/gallery', validateRequest(galleryCreateSchema), catalogCtrl.createGalleryItem);
router.post('/gallery/bulk', catalogCtrl.createGalleryBulk);
router.post('/gallery/bulk-delete', catalogCtrl.bulkDeleteGallery);
router.patch('/gallery/reorder', catalogCtrl.reorderGallery);
router.put('/gallery/:id', validateRequest(galleryCreateSchema.partial()), catalogCtrl.updateGalleryItem);
router.delete('/gallery/:id', catalogCtrl.deleteGalleryItem);

// Testimonials
router.get('/testimonials', catalogCtrl.listTestimonials);
router.post('/testimonials', validateRequest(testimonialSchema), catalogCtrl.createTestimonial);
router.put(
  '/testimonials/:id',
  validateRequest(testimonialSchema.partial()),
  catalogCtrl.updateTestimonial
);
router.delete('/testimonials/:id', catalogCtrl.deleteTestimonial);

// Enquiries
router.get('/enquiries', enquiryCtrl.listEnquiries);
router.get('/enquiries/export', enquiryCtrl.exportEnquiriesCsv);
router.get('/enquiries/:id', enquiryCtrl.getEnquiry);
router.patch('/enquiries/:id', validateRequest(enquiryUpdateSchema), enquiryCtrl.updateEnquiry);
router.delete('/enquiries/:id', enquiryCtrl.deleteEnquiry);

// FAQs
router.get('/faqs', catalogCtrl.listFAQs);
router.post('/faqs', validateRequest(faqSchema), catalogCtrl.createFAQ);
router.patch('/faqs/reorder', catalogCtrl.reorderFAQs);
router.put('/faqs/:id', validateRequest(faqSchema.partial()), catalogCtrl.updateFAQ);
router.delete('/faqs/:id', catalogCtrl.deleteFAQ);

// Navigation
router.get('/navigation', contentCtrl.listNavigation);
router.post('/navigation', validateRequest(navigationSchema), contentCtrl.createNavigation);
router.patch('/navigation/reorder', contentCtrl.reorderNavigation);
router.put(
  '/navigation/:id',
  validateRequest(navigationSchema.partial()),
  contentCtrl.updateNavigation
);
router.delete('/navigation/:id', contentCtrl.deleteNavigation);

// SEO Settings
router.get('/seo', contentCtrl.listSEO);
router.put('/seo/:pageKey', contentCtrl.upsertSEO);

module.exports = router;

const express = require('express');
const publicController = require('../controllers/publicController');
const validateRequest = require('../middleware/validateRequest');
const { enquiryLimiter } = require('../middleware/rateLimiters');
const { enquiryCreateSchema } = require('../utils/validators');

const router = express.Router();

router.get('/bootstrap', publicController.getBootstrap);
router.get('/homepage', publicController.getHomepage);
router.get('/about', publicController.getAbout);
router.get('/services', publicController.getServices);
router.get('/services/:slug', publicController.getServiceBySlug);
router.get('/projects', publicController.getProjects);
router.get('/projects/:slug', publicController.getProjectBySlug);
router.get('/gallery', publicController.getGallery);
router.get('/testimonials', publicController.getTestimonials);
router.get('/faqs', publicController.getFAQs);
router.post(
  '/enquiries',
  enquiryLimiter,
  validateRequest(enquiryCreateSchema),
  publicController.submitEnquiry
);

module.exports = router;

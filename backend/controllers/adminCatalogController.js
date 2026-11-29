const Service = require('../models/Service');
const Project = require('../models/Project');
const GalleryImage = require('../models/GalleryImage');
const Testimonial = require('../models/Testimonial');
const FAQ = require('../models/FAQ');
const ApiError = require('../utils/ApiError');
const { sendResponse, asyncHandler } = require('../utils/ApiResponse');
const { deleteMedia } = require('../services/mediaService');

// ---- SERVICES ----
const listServices = asyncHandler(async (req, res) => {
  const services = await Service.find().sort({ displayOrder: 1, createdAt: 1 }).lean();
  return sendResponse(res, 200, 'Services loaded', { services });
});

const createService = asyncHandler(async (req, res) => {
  const service = await Service.create(req.body);
  return sendResponse(res, 201, 'Service created successfully', { service });
});

const updateService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) throw new ApiError(404, 'Service not found.');
  Object.assign(service, req.body);
  await service.save();
  return sendResponse(res, 200, 'Service updated successfully', { service });
});

const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findByIdAndDelete(req.params.id);
  if (!service) throw new ApiError(404, 'Service not found.');
  if (service.coverImagePublicId) await deleteMedia(service.coverImagePublicId);
  for (const img of service.galleryImages || []) {
    if (img.publicId) await deleteMedia(img.publicId);
  }
  return sendResponse(res, 200, 'Service deleted successfully');
});

const reorderServices = asyncHandler(async (req, res) => {
  const { orderedIds } = req.body;
  if (!Array.isArray(orderedIds)) throw new ApiError(400, 'orderedIds array is required.');
  await Promise.all(
    orderedIds.map((id, index) => Service.findByIdAndUpdate(id, { displayOrder: index }))
  );
  const services = await Service.find().sort({ displayOrder: 1 }).lean();
  return sendResponse(res, 200, 'Service order updated', { services });
});

// ---- PROJECTS ----
const listProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find().sort({ displayOrder: 1, createdAt: -1 }).lean();
  return sendResponse(res, 200, 'Projects loaded', { projects });
});

const createProject = asyncHandler(async (req, res) => {
  const project = await Project.create(req.body);
  return sendResponse(res, 201, 'Project created successfully', { project });
});

const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) throw new ApiError(404, 'Project not found.');
  Object.assign(project, req.body);
  await project.save();
  return sendResponse(res, 200, 'Project updated successfully', { project });
});

const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) throw new ApiError(404, 'Project not found.');
  if (project.coverImagePublicId) await deleteMedia(project.coverImagePublicId);
  for (const img of project.images || []) {
    if (img.publicId) await deleteMedia(img.publicId);
  }
  return sendResponse(res, 200, 'Project deleted successfully');
});

const reorderProjects = asyncHandler(async (req, res) => {
  const { orderedIds } = req.body;
  if (!Array.isArray(orderedIds)) throw new ApiError(400, 'orderedIds array is required.');
  await Promise.all(
    orderedIds.map((id, index) => Project.findByIdAndUpdate(id, { displayOrder: index }))
  );
  const projects = await Project.find().sort({ displayOrder: 1 }).lean();
  return sendResponse(res, 200, 'Project order updated', { projects });
});

// ---- GALLERY ----
const listGallery = asyncHandler(async (req, res) => {
  const { category, search } = req.query;
  const filter = {};
  if (category && category !== 'All') filter.category = category;
  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { category: { $regex: search, $options: 'i' } },
    ];
  }
  const images = await GalleryImage.find(filter).sort({ displayOrder: 1, createdAt: -1 }).lean();
  return sendResponse(res, 200, 'Gallery loaded', { images });
});

const createGalleryItem = asyncHandler(async (req, res) => {
  const image = await GalleryImage.create(req.body);
  return sendResponse(res, 201, 'Gallery image saved', { image });
});

const createGalleryBulk = asyncHandler(async (req, res) => {
  const { items } = req.body;
  if (!Array.isArray(items) || items.length === 0) {
    throw new ApiError(400, 'items array is required.');
  }
  const images = await GalleryImage.insertMany(items);
  return sendResponse(res, 201, `${images.length} gallery images saved`, { images });
});

const updateGalleryItem = asyncHandler(async (req, res) => {
  const image = await GalleryImage.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!image) throw new ApiError(404, 'Gallery image not found.');
  return sendResponse(res, 200, 'Gallery image updated', { image });
});

const deleteGalleryItem = asyncHandler(async (req, res) => {
  const image = await GalleryImage.findByIdAndDelete(req.params.id);
  if (!image) throw new ApiError(404, 'Gallery image not found.');
  if (image.publicId) await deleteMedia(image.publicId);
  return sendResponse(res, 200, 'Gallery image deleted');
});

const bulkDeleteGallery = asyncHandler(async (req, res) => {
  const { ids } = req.body;
  if (!Array.isArray(ids) || ids.length === 0) {
    throw new ApiError(400, 'ids array is required.');
  }
  const docs = await GalleryImage.find({ _id: { $in: ids } });
  await GalleryImage.deleteMany({ _id: { $in: ids } });
  await Promise.all(docs.map((doc) => (doc.publicId ? deleteMedia(doc.publicId) : null)));
  return sendResponse(res, 200, `${docs.length} gallery images deleted`);
});

const reorderGallery = asyncHandler(async (req, res) => {
  const { orderedIds } = req.body;
  if (!Array.isArray(orderedIds)) throw new ApiError(400, 'orderedIds array is required.');
  await Promise.all(
    orderedIds.map((id, index) => GalleryImage.findByIdAndUpdate(id, { displayOrder: index }))
  );
  const images = await GalleryImage.find().sort({ displayOrder: 1 }).lean();
  return sendResponse(res, 200, 'Gallery order updated', { images });
});

// ---- TESTIMONIALS ----
const listTestimonials = asyncHandler(async (req, res) => {
  const testimonials = await Testimonial.find().sort({ displayOrder: 1, createdAt: -1 }).lean();
  return sendResponse(res, 200, 'Testimonials loaded', { testimonials });
});

const createTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.create(req.body);
  return sendResponse(res, 201, 'Testimonial added', { testimonial });
});

const updateTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!testimonial) throw new ApiError(404, 'Testimonial not found.');
  return sendResponse(res, 200, 'Testimonial updated', { testimonial });
});

const deleteTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
  if (!testimonial) throw new ApiError(404, 'Testimonial not found.');
  if (testimonial.customerPhotoPublicId) await deleteMedia(testimonial.customerPhotoPublicId);
  return sendResponse(res, 200, 'Testimonial deleted');
});

// ---- FAQs ----
const listFAQs = asyncHandler(async (req, res) => {
  const faqs = await FAQ.find().sort({ displayOrder: 1, createdAt: 1 }).lean();
  return sendResponse(res, 200, 'FAQs loaded', { faqs });
});

const createFAQ = asyncHandler(async (req, res) => {
  const faq = await FAQ.create(req.body);
  return sendResponse(res, 201, 'FAQ added', { faq });
});

const updateFAQ = asyncHandler(async (req, res) => {
  const faq = await FAQ.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!faq) throw new ApiError(404, 'FAQ not found.');
  return sendResponse(res, 200, 'FAQ updated', { faq });
});

const deleteFAQ = asyncHandler(async (req, res) => {
  const faq = await FAQ.findByIdAndDelete(req.params.id);
  if (!faq) throw new ApiError(404, 'FAQ not found.');
  return sendResponse(res, 200, 'FAQ deleted');
});

const reorderFAQs = asyncHandler(async (req, res) => {
  const { orderedIds } = req.body;
  if (!Array.isArray(orderedIds)) throw new ApiError(400, 'orderedIds array is required.');
  await Promise.all(
    orderedIds.map((id, index) => FAQ.findByIdAndUpdate(id, { displayOrder: index }))
  );
  const faqs = await FAQ.find().sort({ displayOrder: 1 }).lean();
  return sendResponse(res, 200, 'FAQ order updated', { faqs });
});

module.exports = {
  listServices,
  createService,
  updateService,
  deleteService,
  reorderServices,
  listProjects,
  createProject,
  updateProject,
  deleteProject,
  reorderProjects,
  listGallery,
  createGalleryItem,
  createGalleryBulk,
  updateGalleryItem,
  deleteGalleryItem,
  bulkDeleteGallery,
  reorderGallery,
  listTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
  listFAQs,
  createFAQ,
  updateFAQ,
  deleteFAQ,
  reorderFAQs,
};

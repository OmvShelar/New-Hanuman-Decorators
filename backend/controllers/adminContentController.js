const SiteSettings = require('../models/SiteSettings');
const HomepageContent = require('../models/HomepageContent');
const AboutContent = require('../models/AboutContent');
const Service = require('../models/Service');
const Project = require('../models/Project');
const GalleryImage = require('../models/GalleryImage');
const Testimonial = require('../models/Testimonial');
const Enquiry = require('../models/Enquiry');
const NavigationItem = require('../models/NavigationItem');
const SEOSettings = require('../models/SEOSettings');
const ApiError = require('../utils/ApiError');
const { sendResponse, asyncHandler } = require('../utils/ApiResponse');
const { isCloudinaryConfigured } = require('../config/cloudinary');

const getDashboardStats = asyncHandler(async (req, res) => {
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
  sixMonthsAgo.setDate(1);
  sixMonthsAgo.setHours(0, 0, 0, 0);

  const [
    totalEnquiries,
    newEnquiries,
    totalProjects,
    totalServices,
    totalGalleryImages,
    publishedTestimonials,
    recentEnquiries,
    recentProjects,
    statusBreakdown,
    monthlyTrendRaw,
  ] = await Promise.all([
    Enquiry.countDocuments(),
    Enquiry.countDocuments({ status: 'New' }),
    Project.countDocuments(),
    Service.countDocuments(),
    GalleryImage.countDocuments(),
    Testimonial.countDocuments({ isPublished: true }),
    Enquiry.find().sort({ createdAt: -1 }).limit(6).lean(),
    Project.find().sort({ createdAt: -1 }).limit(4).lean(),
    Enquiry.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Enquiry.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]),
  ]);

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthlyTrends = [];
  const cursor = new Date(sixMonthsAgo);
  for (let i = 0; i < 6; i += 1) {
    const y = cursor.getFullYear();
    const m = cursor.getMonth() + 1;
    const match = monthlyTrendRaw.find((r) => r._id.year === y && r._id.month === m);
    monthlyTrends.push({
      label: `${monthNames[m - 1]} ${String(y).slice(-2)}`,
      count: match ? match.count : 0,
    });
    cursor.setMonth(cursor.getMonth() + 1);
  }

  return sendResponse(res, 200, 'Dashboard metrics loaded', {
    counts: {
      totalEnquiries,
      newEnquiries,
      totalProjects,
      totalServices,
      totalGalleryImages,
      publishedTestimonials,
    },
    statusBreakdown: statusBreakdown.map((item) => ({
      status: item._id,
      count: item.count,
    })),
    monthlyTrends,
    recentEnquiries,
    recentProjects,
    storageMode: isCloudinaryConfigured() ? 'cloudinary' : 'local-dev',
  });
});

const getHomepageContent = asyncHandler(async (req, res) => {
  let content = await HomepageContent.findOne().lean();
  if (!content) content = await HomepageContent.create({});
  return sendResponse(res, 200, 'Homepage CMS data loaded', { content });
});

const updateHomepageContent = asyncHandler(async (req, res) => {
  let content = await HomepageContent.findOne();
  if (!content) {
    content = await HomepageContent.create(req.body);
  } else {
    Object.assign(content, req.body);
    await content.save();
  }
  return sendResponse(res, 200, 'Homepage content updated successfully', { content });
});

const getAboutContent = asyncHandler(async (req, res) => {
  let about = await AboutContent.findOne().lean();
  if (!about) about = await AboutContent.create({});
  return sendResponse(res, 200, 'About CMS data loaded', { about });
});

const updateAboutContent = asyncHandler(async (req, res) => {
  let about = await AboutContent.findOne();
  if (!about) {
    about = await AboutContent.create(req.body);
  } else {
    Object.assign(about, req.body);
    await about.save();
  }
  return sendResponse(res, 200, 'About Us content updated successfully', { about });
});

const getSiteSettings = asyncHandler(async (req, res) => {
  let settings = await SiteSettings.findOne().lean();
  if (!settings) settings = await SiteSettings.create({});
  return sendResponse(res, 200, 'Website settings loaded', { settings });
});

const updateSiteSettings = asyncHandler(async (req, res) => {
  let settings = await SiteSettings.findOne();
  if (!settings) {
    settings = await SiteSettings.create(req.body);
  } else {
    Object.assign(settings, req.body);
    await settings.save();
  }
  return sendResponse(res, 200, 'Website settings updated successfully', { settings });
});

// Navigation Manager
const listNavigation = asyncHandler(async (req, res) => {
  const items = await NavigationItem.find().sort({ displayOrder: 1, createdAt: 1 }).lean();
  return sendResponse(res, 200, 'Navigation items loaded', { items });
});

const createNavigation = asyncHandler(async (req, res) => {
  const item = await NavigationItem.create(req.body);
  return sendResponse(res, 201, 'Navigation item added', { item });
});

const updateNavigation = asyncHandler(async (req, res) => {
  const item = await NavigationItem.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!item) throw new ApiError(404, 'Navigation item not found.');
  return sendResponse(res, 200, 'Navigation item updated', { item });
});

const deleteNavigation = asyncHandler(async (req, res) => {
  const item = await NavigationItem.findByIdAndDelete(req.params.id);
  if (!item) throw new ApiError(404, 'Navigation item not found.');
  return sendResponse(res, 200, 'Navigation item deleted');
});

const reorderNavigation = asyncHandler(async (req, res) => {
  const { orderedIds } = req.body;
  if (!Array.isArray(orderedIds)) throw new ApiError(400, 'orderedIds array is required.');
  await Promise.all(
    orderedIds.map((id, index) =>
      NavigationItem.findByIdAndUpdate(id, { displayOrder: index })
    )
  );
  const items = await NavigationItem.find().sort({ displayOrder: 1 }).lean();
  return sendResponse(res, 200, 'Navigation order saved', { items });
});

// SEO Manager
const listSEO = asyncHandler(async (req, res) => {
  const seoList = await SEOSettings.find().sort({ pageKey: 1 }).lean();
  return sendResponse(res, 200, 'SEO settings loaded', { seoList });
});

const upsertSEO = asyncHandler(async (req, res) => {
  const { pageKey } = req.params;
  const updated = await SEOSettings.findOneAndUpdate(
    { pageKey: pageKey.toLowerCase() },
    { ...req.body, pageKey: pageKey.toLowerCase() },
    { new: true, upsert: true, runValidators: true }
  );
  return sendResponse(res, 200, 'SEO configuration saved', { seo: updated });
});

module.exports = {
  getDashboardStats,
  getHomepageContent,
  updateHomepageContent,
  getAboutContent,
  updateAboutContent,
  getSiteSettings,
  updateSiteSettings,
  listNavigation,
  createNavigation,
  updateNavigation,
  deleteNavigation,
  reorderNavigation,
  listSEO,
  upsertSEO,
};

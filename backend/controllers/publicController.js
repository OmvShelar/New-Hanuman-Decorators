const SiteSettings = require('../models/SiteSettings');
const HomepageContent = require('../models/HomepageContent');
const AboutContent = require('../models/AboutContent');
const Service = require('../models/Service');
const Project = require('../models/Project');
const GalleryImage = require('../models/GalleryImage');
const Testimonial = require('../models/Testimonial');
const FAQ = require('../models/FAQ');
const NavigationItem = require('../models/NavigationItem');
const SEOSettings = require('../models/SEOSettings');
const Enquiry = require('../models/Enquiry');
const ApiError = require('../utils/ApiError');
const { sendResponse, asyncHandler } = require('../utils/ApiResponse');
const { sendEnquiryNotification } = require('../services/emailService');

const getBootstrap = asyncHandler(async (req, res) => {
  const [settings, navigation, seoList] = await Promise.all([
    SiteSettings.findOne().lean(),
    NavigationItem.find({ isVisible: true }).sort({ displayOrder: 1, createdAt: 1 }).lean(),
    SEOSettings.find().lean(),
  ]);

  const seoMap = {};
  for (const item of seoList) {
    seoMap[item.pageKey] = item;
  }

  return sendResponse(res, 200, 'Bootstrap data loaded', {
    settings: settings || {},
    navigation,
    seo: seoMap,
  });
});

const getHomepage = asyncHandler(async (req, res) => {
  const [content, services, projects, testimonials, gallery] = await Promise.all([
    HomepageContent.findOne().lean(),
    Service.find({ isPublished: true }).sort({ isFeatured: -1, displayOrder: 1, createdAt: 1 }).lean(),
    Project.find({ isPublished: true }).sort({ isFeatured: -1, displayOrder: 1, createdAt: -1 }).lean(),
    Testimonial.find({ isPublished: true }).sort({ displayOrder: 1, createdAt: -1 }).lean(),
    GalleryImage.find({ isPublished: true }).sort({ displayOrder: 1, createdAt: -1 }).lean(),
  ]);

  return sendResponse(res, 200, 'Homepage loaded', {
    content: content || {},
    services,
    projects,
    testimonials,
    gallery,
  });
});

const getAbout = asyncHandler(async (req, res) => {
  const [about, homepage] = await Promise.all([
    AboutContent.findOne().lean(),
    HomepageContent.findOne().select('whyChooseEyebrow whyChooseHeading whyChooseSubtitle whyChooseItems').lean(),
  ]);

  return sendResponse(res, 200, 'About content loaded', {
    about: about || {},
    whyChoose: homepage || {},
  });
});

const getServices = asyncHandler(async (req, res) => {
  const { category } = req.query;
  const filter = { isPublished: true };
  if (category && category !== 'All') filter.category = category;

  const services = await Service.find(filter).sort({ displayOrder: 1, createdAt: 1 }).lean();
  return sendResponse(res, 200, 'Services loaded', { services });
});

const getServiceBySlug = asyncHandler(async (req, res) => {
  const service = await Service.findOne({ slug: req.params.slug, isPublished: true }).lean();
  if (!service) throw new ApiError(404, 'Service not found.');

  const related = await Service.find({
    isPublished: true,
    _id: { $ne: service._id },
  })
    .sort({ displayOrder: 1 })
    .limit(3)
    .lean();

  return sendResponse(res, 200, 'Service detail loaded', { service, related });
});

const getProjects = asyncHandler(async (req, res) => {
  const { category } = req.query;
  const filter = { isPublished: true };
  if (category && category !== 'All') filter.category = category;

  const projects = await Project.find(filter).sort({ displayOrder: 1, createdAt: -1 }).lean();
  return sendResponse(res, 200, 'Projects loaded', { projects });
});

const getProjectBySlug = asyncHandler(async (req, res) => {
  const project = await Project.findOne({ slug: req.params.slug, isPublished: true }).lean();
  if (!project) throw new ApiError(404, 'Project not found.');

  let related = await Project.find({
    isPublished: true,
    _id: { $ne: project._id },
    category: project.category,
  })
    .sort({ displayOrder: 1 })
    .limit(3)
    .lean();

  if (related.length < 3) {
    const extra = await Project.find({
      isPublished: true,
      _id: { $nin: [project._id, ...related.map((r) => r._id)] },
    })
      .sort({ displayOrder: 1 })
      .limit(3 - related.length)
      .lean();
    related = [...related, ...extra];
  }

  return sendResponse(res, 200, 'Project detail loaded', { project, related });
});

const getGallery = asyncHandler(async (req, res) => {
  const { category } = req.query;
  const filter = { isPublished: true };
  if (category && category !== 'All') filter.category = category;

  const images = await GalleryImage.find(filter).sort({ displayOrder: 1, createdAt: -1 }).lean();
  return sendResponse(res, 200, 'Gallery loaded', { images });
});

const getTestimonials = asyncHandler(async (req, res) => {
  const testimonials = await Testimonial.find({ isPublished: true })
    .sort({ displayOrder: 1, createdAt: -1 })
    .lean();
  return sendResponse(res, 200, 'Testimonials loaded', { testimonials });
});

const getFAQs = asyncHandler(async (req, res) => {
  const faqs = await FAQ.find({ isPublished: true }).sort({ displayOrder: 1, createdAt: 1 }).lean();
  return sendResponse(res, 200, 'FAQs loaded', { faqs });
});

const submitEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.create(req.body);
  const settings = await SiteSettings.findOne().lean();

  // Fire-and-forget email notification so user response stays fast
  sendEnquiryNotification(enquiry, settings).catch((err) => {
    console.error('[Enquiry Email Error]', err.message);
  });

  return sendResponse(
    res,
    201,
    'Thank you! Your consultation request has been received. Our design team will reach out shortly.',
    { enquiryId: enquiry._id }
  );
});

const getSitemap = asyncHandler(async (req, res) => {
  const baseUrl = (process.env.PUBLIC_SITE_URL || process.env.FRONTEND_URL || 'http://localhost:5173').replace(/\/$/, '');
  const [services, projects] = await Promise.all([
    Service.find({ isPublished: true }).select('slug updatedAt').lean(),
    Project.find({ isPublished: true }).select('slug updatedAt').lean(),
  ]);

  const staticPaths = [
    '',
    '/about',
    '/services',
    '/projects',
    '/gallery',
    '/contact',
    '/faq',
    '/privacy-policy',
    '/terms',
  ];

  const urls = [
    ...staticPaths.map((p) => ({
      loc: `${baseUrl}${p}`,
      priority: p === '' ? '1.0' : '0.8',
    })),
    ...services.map((s) => ({
      loc: `${baseUrl}/services/${s.slug}`,
      lastmod: s.updatedAt ? new Date(s.updatedAt).toISOString() : undefined,
      priority: '0.7',
    })),
    ...projects.map((p) => ({
      loc: `${baseUrl}/projects/${p.slug}`,
      lastmod: p.updatedAt ? new Date(p.updatedAt).toISOString() : undefined,
      priority: '0.7',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ''}
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  res.header('Content-Type', 'application/xml');
  return res.send(xml);
});

const getRobots = (req, res) => {
  const baseUrl = (process.env.PUBLIC_SITE_URL || process.env.FRONTEND_URL || 'http://localhost:5173').replace(/\/$/, '');
  res.header('Content-Type', 'text/plain');
  return res.send(`User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${baseUrl}/sitemap.xml\n`);
};

module.exports = {
  getBootstrap,
  getHomepage,
  getAbout,
  getServices,
  getServiceBySlug,
  getProjects,
  getProjectBySlug,
  getGallery,
  getTestimonials,
  getFAQs,
  submitEnquiry,
  getSitemap,
  getRobots,
};

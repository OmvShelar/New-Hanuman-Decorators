const { z } = require('zod');

const loginSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z
    .string()
    .min(8, 'New password must be at least 8 characters')
    .max(72, 'Password too long'),
});

const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address'),
});

const resetPasswordSchema = z.object({
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(72, 'Password too long'),
});

const enquiryCreateSchema = z.object({
  customerName: z.string().trim().min(2, 'Full name is required').max(120),
  mobileNumber: z
    .string()
    .trim()
    .min(8, 'Valid mobile number is required')
    .max(25),
  email: z.string().trim().email('Valid email address is required'),
  eventType: z.string().trim().min(2, 'Please select an event type').max(120),
  eventDate: z.string().trim().min(2, 'Event date is required').max(60),
  eventLocation: z.string().trim().min(2, 'Event location is required').max(180),
  budget: z.string().trim().max(100).optional().default(''),
  requirements: z
    .string()
    .trim()
    .min(10, 'Please share a few details about your celebration')
    .max(3000),
  sourcePage: z.string().trim().max(100).optional().default('website'),
});

const enquiryUpdateSchema = z.object({
  status: z
    .enum(['New', 'Contacted', 'Follow-up', 'Converted', 'Closed'])
    .optional(),
  internalNotes: z.string().max(4000).optional(),
});

const serviceSchema = z.object({
  title: z.string().trim().min(2, 'Title is required').max(140),
  category: z.string().trim().min(2).max(100).default('Wedding & Ceremonial'),
  shortDescription: z.string().trim().min(5).max(400),
  detailedDescription: z.string().trim().min(10),
  coverImageUrl: z.string().trim().optional().default(''),
  coverImagePublicId: z.string().trim().optional().default(''),
  galleryImages: z
    .array(
      z.object({
        url: z.string().trim(),
        publicId: z.string().trim().optional().default(''),
        caption: z.string().trim().optional().default(''),
      })
    )
    .optional()
    .default([]),
  features: z.array(z.string().trim()).optional().default([]),
  displayOrder: z.coerce.number().int().optional().default(0),
  isPublished: z.boolean().optional().default(true),
  isFeatured: z.boolean().optional().default(false),
});

const projectSchema = z.object({
  title: z.string().trim().min(2, 'Title is required').max(160),
  category: z.string().trim().min(2).max(100),
  location: z.string().trim().min(2).max(160),
  eventDate: z.string().trim().max(80).optional().default(''),
  shortDescription: z.string().trim().max(400).optional().default(''),
  description: z.string().trim().min(10),
  coverImageUrl: z.string().trim().optional().default(''),
  coverImagePublicId: z.string().trim().optional().default(''),
  images: z
    .array(
      z.object({
        url: z.string().trim(),
        publicId: z.string().trim().optional().default(''),
        caption: z.string().trim().optional().default(''),
      })
    )
    .optional()
    .default([]),
  layoutSize: z.enum(['portrait', 'landscape', 'wide']).optional().default('landscape'),
  displayOrder: z.coerce.number().int().optional().default(0),
  isPublished: z.boolean().optional().default(true),
  isFeatured: z.boolean().optional().default(false),
});

const galleryCreateSchema = z.object({
  title: z.string().trim().min(1).max(160),
  description: z.string().trim().max(500).optional().default(''),
  category: z.string().trim().min(2).max(100),
  imageUrl: z.string().trim().min(1),
  publicId: z.string().trim().optional().default(''),
  aspectRatio: z.enum(['portrait', 'landscape', 'square']).optional().default('landscape'),
  displayOrder: z.coerce.number().int().optional().default(0),
  isPublished: z.boolean().optional().default(true),
});

const testimonialSchema = z.object({
  customerName: z.string().trim().min(2).max(120),
  eventType: z.string().trim().min(2).max(100),
  eventDate: z.string().trim().max(60).optional().default(''),
  rating: z.coerce.number().min(1).max(5).default(5),
  review: z.string().trim().min(5).max(2000),
  customerPhotoUrl: z.string().trim().optional().default(''),
  customerPhotoPublicId: z.string().trim().optional().default(''),
  isPublished: z.boolean().optional().default(true),
  displayOrder: z.coerce.number().int().optional().default(0),
});

const faqSchema = z.object({
  question: z.string().trim().min(5).max(300),
  answer: z.string().trim().min(5).max(3000),
  category: z.string().trim().max(80).optional().default('General'),
  displayOrder: z.coerce.number().int().optional().default(0),
  isPublished: z.boolean().optional().default(true),
});

const navigationSchema = z.object({
  label: z.string().trim().min(1).max(60),
  path: z.string().trim().min(1).max(200),
  isExternal: z.boolean().optional().default(false),
  isCta: z.boolean().optional().default(false),
  isVisible: z.boolean().optional().default(true),
  displayOrder: z.coerce.number().int().optional().default(0),
});

module.exports = {
  loginSchema,
  changePasswordSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  enquiryCreateSchema,
  enquiryUpdateSchema,
  serviceSchema,
  projectSchema,
  galleryCreateSchema,
  testimonialSchema,
  faqSchema,
  navigationSchema,
};

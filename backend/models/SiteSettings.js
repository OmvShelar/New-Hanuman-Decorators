const mongoose = require('mongoose');

const siteSettingsSchema = new mongoose.Schema(
  {
    businessName: { type: String, default: 'New Hanuman Decorators', trim: true },
    marathiName: { type: String, default: 'न्यू हनुमान डेकोरेटर्स', trim: true },
    tagline: {
      type: String,
      default: 'Bespoke Wedding & Luxury Event Architecture',
      trim: true,
    },
    shortDescription: {
      type: String,
      default:
        'Crafting royal Indian wedding mandaps, opulent reception stages, and unforgettable floral celebrations with timeless craftsmanship.',
    },
    logoLightUrl: { type: String, default: '' },
    logoLightPublicId: { type: String, default: '' },
    logoDarkUrl: { type: String, default: '' },
    logoDarkPublicId: { type: String, default: '' },
    faviconUrl: { type: String, default: '' },
    faviconPublicId: { type: String, default: '' },
    phone: { type: String, default: '+91 98000 00000', trim: true },
    secondaryPhone: { type: String, default: '', trim: true },
    whatsappNumber: { type: String, default: '919800000000', trim: true },
    email: { type: String, default: 'hello@newhanumandecorators.com', trim: true },
    address: {
      type: String,
      default: 'Studio Address — Update via Admin Settings',
      trim: true,
    },
    city: { type: String, default: 'Pune, Maharashtra', trim: true },
    googleMapsLink: { type: String, default: 'https://maps.google.com', trim: true },
    googleMapsEmbedUrl: { type: String, default: '', trim: true },
    instagramUrl: { type: String, default: 'https://instagram.com', trim: true },
    facebookUrl: { type: String, default: 'https://facebook.com', trim: true },
    youtubeUrl: { type: String, default: '', trim: true },
    businessHours: {
      type: String,
      default: 'Monday – Sunday: 10:00 AM – 8:30 PM',
      trim: true,
    },
    copyrightText: {
      type: String,
      default: 'New Hanuman Decorators. All Rights Reserved.',
      trim: true,
    },
    privacyPolicyContent: {
      type: String,
      default:
        'New Hanuman Decorators respects your privacy. Any enquiry details submitted on this website—including your name, phone number, email address, event date, and event requirements—are used strictly to prepare consultations and decoration proposals for your celebration. We never sell or share your personal contact information with third-party marketers.',
    },
    termsContent: {
      type: String,
      default:
        'All decoration designs, architectural installations, floral concepts, and venue styling proposals presented by New Hanuman Decorators are bespoke creative works. Event bookings are confirmed upon mutually agreed quotation terms, venue inspection schedules, and advance confirmation milestones.',
    },
    defaultSeoTitle: {
      type: String,
      default: 'New Hanuman Decorators | Luxury Wedding & Event Decoration',
    },
    defaultSeoDescription: {
      type: String,
      default:
        'New Hanuman Decorators designs bespoke Indian wedding mandaps, floral reception stages, haldi & mehendi experiences, and corporate gala decor.',
    },
    defaultOgImage: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SiteSettings', siteSettingsSchema);

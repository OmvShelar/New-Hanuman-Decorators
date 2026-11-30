const mongoose = require('mongoose');

const heroSlideSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, default: '' },
    mediaType: { type: String, enum: ['image', 'video'], default: 'image' },
    caption: { type: String, default: '' },
    order: { type: Number, default: 0 },
  },
  { _id: true }
);

const homepageContentSchema = new mongoose.Schema(
  {
    heroEyebrow: {
      type: String,
      default: 'NEW HANUMAN DECORATORS  •  न्यू हनुमान डेकोरेटर्स',
    },
    heroHeadline: {
      type: String,
      default: 'Where Celebrations Become Extraordinary.',
    },
    heroSubheadline: {
      type: String,
      default:
        'We transform spaces into unforgettable experiences through creativity, craftsmanship and extraordinary decoration.',
    },
    heroPrimaryCtaText: { type: String, default: 'Explore Our Work' },
    heroPrimaryCtaLink: { type: String, default: '/projects' },
    heroSecondaryCtaText: { type: String, default: 'Plan Your Event' },
    heroSecondaryCtaLink: { type: String, default: '#enquiry' },
    heroSlides: { type: [heroSlideSchema], default: [] },

    introEyebrow: { type: String, default: 'THE ATELIER' },
    introHeading: {
      type: String,
      default: 'Creating Experiences Beyond Imagination.',
    },
    introParagraph1: {
      type: String,
      default:
        'At New Hanuman Decorators, every celebration begins as an architectural canvas. From intricately carved royal mandaps bathed in warm chandelier light to fragrant floral aisles and contemporary reception stages, we compose spaces that honour tradition while feeling unmistakably modern.',
    },
    introParagraph2: {
      type: String,
      default:
        'With meticulous attention to proportion, bespoke drapery, curated botanical artistry and disciplined execution, our studio turns wedding venues, heritage courtyards and grand ballrooms into timeless memories.',
    },
    introImageUrl: { type: String, default: '' },
    introImagePublicId: { type: String, default: '' },
    introCtaText: { type: String, default: 'Learn More' },
    introCtaLink: { type: String, default: '/about' },

    servicesEyebrow: { type: String, default: 'CURATED EXPERTISE' },
    servicesHeading: { type: String, default: 'Signature Decoration Services' },
    servicesSubtitle: {
      type: String,
      default:
        'Bespoke floral architecture, traditional mandaps, ambient lighting and end-to-end venue styling tailored to each ceremony.',
    },

    projectsEyebrow: { type: String, default: 'PORTFOLIO ARCHIVE' },
    projectsHeading: { type: String, default: 'Featured Celebrations' },
    projectsSubtitle: {
      type: String,
      default:
        'Explore handcrafted stages, heritage mandaps, luminous evening aisles and bespoke ceremonial installations.',
    },

    whyChooseEyebrow: { type: String, default: 'THE NHD STANDARD' },
    whyChooseHeading: { type: String, default: 'Why Families & Hosts Trust Us' },
    whyChooseSubtitle: {
      type: String,
      default:
        'Every element is thoughtfully designed, engineered and styled with enduring elegance.',
    },
    whyChooseItems: {
      type: [
        {
          title: { type: String, required: true },
          description: { type: String, required: true },
          icon: { type: String, default: 'Sparkles' },
        },
      ],
      default: [],
    },

    statsEyebrow: { type: String, default: 'CRAFT & MILESTONES' },
    statsHeading: { type: String, default: 'Milestones in Celebration Design' },
    stats: {
      type: [
        {
          label: { type: String, required: true },
          value: { type: Number, default: 0 },
          suffix: { type: String, default: '+' },
          isPlaceholder: { type: Boolean, default: true },
        },
      ],
      default: [],
    },

    processEyebrow: { type: String, default: 'OUR PROCESS' },
    processHeading: { type: String, default: 'The Signature Experience' },
    processSubtitle: {
      type: String,
      default:
        'From your initial vision to the moment your guests step beneath the floral canopy, every stage unfolds seamlessly.',
    },
    processSteps: {
      type: [
        {
          stepNumber: { type: String, required: true },
          title: { type: String, required: true },
          description: { type: String, required: true },
        },
      ],
      default: [],
    },

    testimonialsEyebrow: { type: String, default: 'CLIENT REFLECTIONS' },
    testimonialsHeading: { type: String, default: 'Words of Appreciation' },
    testimonialsSubtitle: {
      type: String,
      default:
        'Verified stories and gratitude shared by families and corporate hosts.',
    },

    enquiryEyebrow: { type: String, default: 'PRIVATE CONSULTATION' },
    enquiryHeading: {
      type: String,
      default: "Let's Create Something Unforgettable.",
    },
    enquirySubtitle: {
      type: String,
      default:
        'Share your celebration dates, venue and aesthetic vision. Our design studio will curate a bespoke decoration consultation.',
    },

    instagramEyebrow: { type: String, default: 'SOCIAL JOURNAL' },
    instagramHeading: { type: String, default: 'Follow Our Creative Journey.' },
    instagramSubtitle: {
      type: String,
      default:
        'Behind-the-scenes floral artistry, stage architecture and celebration highlights.',
    },
    instagramHandle: { type: String, default: '@new_hanuman_decorators' },
    instagramImages: {
      type: [
        {
          url: { type: String, required: true },
          publicId: { type: String, default: '' },
          caption: { type: String, default: '' },
          link: { type: String, default: '' },
        },
      ],
      default: [],
    },

    sections: {
      type: [
        {
          key: { type: String, required: true },
          label: { type: String, required: true },
          visible: { type: Boolean, default: true },
          order: { type: Number, default: 0 },
        },
      ],
      default: [
        { key: 'hero', label: 'Hero Banner', visible: true, order: 0 },
        { key: 'intro', label: 'Brand Introduction', visible: true, order: 1 },
        { key: 'services', label: 'Services Showcase', visible: true, order: 2 },
        { key: 'projects', label: 'Featured Projects', visible: true, order: 3 },
        { key: 'whyChoose', label: 'Why Choose Us', visible: true, order: 4 },
        { key: 'stats', label: 'Our Numbers / Achievements', visible: true, order: 5 },
        { key: 'process', label: 'Signature Process', visible: true, order: 6 },
        { key: 'testimonials', label: 'Testimonials', visible: true, order: 7 },
        { key: 'enquiry', label: 'Enquiry / Get a Quote', visible: true, order: 8 },
        { key: 'instagram', label: 'Instagram Showcase', visible: true, order: 9 },
      ],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('HomepageContent', homepageContentSchema);

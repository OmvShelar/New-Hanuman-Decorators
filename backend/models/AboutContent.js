const mongoose = require('mongoose');

const aboutContentSchema = new mongoose.Schema(
  {
    heroEyebrow: { type: String, default: 'OUR HERITAGE & VISION' },
    heroTitle: {
      type: String,
      default: 'Architecture of Joyful Celebrations',
    },
    heroSubtitle: {
      type: String,
      default:
        'New Hanuman Decorators blends generational Indian ceremonial heritage with contemporary luxury spatial design.',
    },
    heroImageUrl: { type: String, default: '' },
    heroImagePublicId: { type: String, default: '' },

    storyHeading: { type: String, default: 'Crafted with Devotion & Design Discipline' },
    storyContent: {
      type: String,
      default:
        'New Hanuman Decorators was founded on a simple conviction: every milestone celebration deserves architectural dignity, fresh botanical beauty and flawless hospitality.\n\nFrom intimate courtyard Haldi mornings to multi-day palace weddings and corporate gala evenings, our artisans, structural engineers, florists and lighting designers work in harmony to transform ordinary venues into immersive environments.',
    },
    storyImageUrl: { type: String, default: '' },
    storyImagePublicId: { type: String, default: '' },

    missionHeading: { type: String, default: 'Our Mission' },
    missionText: {
      type: String,
      default:
        'To elevate every wedding, cultural festival and milestone gathering through bespoke design, structural excellence, fresh florals and calm, dependable execution.',
    },
    visionHeading: { type: String, default: 'Our Vision' },
    visionText: {
      type: String,
      default:
        'To be the most trusted luxury event decoration atelier—renowned for timeless aesthetics, warm client relationships and unforgettable spatial storytelling.',
    },

    expertiseHeading: { type: String, default: 'Core Pillars of Expertise' },
    expertiseItems: {
      type: [
        {
          title: { type: String, required: true },
          description: { type: String, required: true },
        },
      ],
      default: [],
    },

    teamHeading: { type: String, default: 'Studio Leadership & Artisans' },
    teamSubtitle: {
      type: String,
      default:
        'Dedicated planners, floral directors, drapery specialists and production leads behind every installation.',
    },
    teamMembers: {
      type: [
        {
          name: { type: String, required: true },
          role: { type: String, required: true },
          bio: { type: String, default: '' },
          imageUrl: { type: String, default: '' },
          imagePublicId: { type: String, default: '' },
        },
      ],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AboutContent', aboutContentSchema);

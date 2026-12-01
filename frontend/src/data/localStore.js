import { FULL_GALLERY_CATALOG } from './uploadsCatalog';

const STORAGE_KEY = 'nhd_studio_cms_v6';
const SESSION_KEY = 'nhd_studio_admin_session_v2';

export const EVENT_CATEGORIES = [
  'Lightings',
  'Weddings',
  'Engagements',
  'Birthdays',
  'Haldi & Mehendi',
  'Baby Showers',
  'Corporate Parties',
  'VIP Events',
  'Festival Decor',
];

function categorySamples(category, max = 10, excludeUrl = '') {
  return FULL_GALLERY_CATALOG.filter(
    (img) => img.category === category && img.imageUrl !== excludeUrl
  )
    .slice(0, max)
    .map((img) => ({ url: img.imageUrl, caption: img.title }));
}

function slugify(str) {
  return String(str || 'item')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function makeId(prefix = 'nhd') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function createInitialState() {
  return {
    settings: {
      businessName: 'New Hanuman Decorators',
      marathiName: 'न्यू हनुमान डेकोरेटर्स',
      tagline: 'Simple, Graceful Decor & Specialty Building Lightings',
      shortDescription:
        'Specialty building, street & home lightings along with neat decoration for weddings, engagements, yellow haldi, balloon birthdays, baby showers, and family functions across Kolhapur.',
      phone: '+91 98230 00000',
      whatsappNumber: '919823000000',
      email: 'hello@newhanumandecorators.com',
      address: 'Kolhapur, Maharashtra',
      city: 'Kolhapur, Maharashtra',
      googleMapsLink: 'https://maps.google.com/?q=Kolhapur,Maharashtra',
      googleMapsEmbedUrl: '',
      instagramUrl: 'https://www.instagram.com/new_hanuman_decorators/',
      facebookUrl: 'https://facebook.com',
      businessHours: 'Monday – Sunday: 10:00 AM – 8:30 PM',
      copyrightText: 'New Hanuman Decorators, Kolhapur. All Rights Reserved.',
      defaultOgImage: '/uploads/lightings/IMG_20261108_230123.jpg',
      logoLightUrl: '',
      logoDarkUrl: '',
    },

    navigation: [
      { _id: 'nav_1', label: 'Home', path: '/', displayOrder: 0, isVisible: true, isCta: false },
      { _id: 'nav_2', label: 'About Us', path: '/about', displayOrder: 1, isVisible: true, isCta: false },
      { _id: 'nav_3', label: 'Services', path: '/services', displayOrder: 2, isVisible: true, isCta: false },
      { _id: 'nav_4', label: 'Our Work', path: '/projects', displayOrder: 3, isVisible: true, isCta: false },
      { _id: 'nav_5', label: 'Gallery', path: '/gallery', displayOrder: 4, isVisible: true, isCta: false },
      { _id: 'nav_6', label: 'Testimonials', path: '/#testimonials', displayOrder: 5, isVisible: true, isCta: false },
      { _id: 'nav_7', label: 'Contact', path: '/contact', displayOrder: 6, isVisible: true, isCta: false },
      { _id: 'nav_8', label: 'Get a Quote', path: '/contact#enquiry-form', displayOrder: 7, isVisible: true, isCta: true },
    ],

    seo: {
      home: {
        pageKey: 'home',
        pageLabel: 'Homepage',
        metaTitle: 'New Hanuman Decorators | Building Lightings, Weddings, Haldi & Birthdays in Kolhapur',
        metaDescription:
          'Specialty decorative building, home & street lightings plus clean setups in Kolhapur for weddings, engagements, balloon birthdays, yellow haldi, baby showers and family functions.',
        metaKeywords:
          'New Hanuman Decorators, Kolhapur lightings, building lighting, wedding stages, haldi decoration, birthday balloons, engagement backdrop',
        ogTitle: 'New Hanuman Decorators — Lightings & Graceful Event Decor',
        ogImage: '/uploads/lightings/IMG_20261108_230123.jpg',
      },
      about: {
        pageKey: 'about',
        pageLabel: 'About Us',
        metaTitle: 'About Us | New Hanuman Decorators',
        metaDescription:
          'Get to know New Hanuman Decorators, Kolhapur — known for expert building lightings, clean setups, fresh flowers, and honest service.',
        ogImage: '/uploads/real/real-palace-jali-ivory-stage.jpg',
      },
      services: {
        pageKey: 'services',
        pageLabel: 'Services',
        metaTitle: 'Decoration & Lighting Services | New Hanuman Decorators',
        metaDescription:
          'Browse Building & Street Lightings, Weddings, Engagements, Balloon Birthdays, Haldi & Mehendi, Baby Showers, Corporate Events, and Festival Pandals.',
        ogImage: '/uploads/lightings/IMG_20250929_232950.jpg',
      },
      projects: {
        pageKey: 'projects',
        pageLabel: 'Our Work / Portfolio',
        metaTitle: 'Our Work | New Hanuman Decorators',
        metaDescription:
          'See real building lightings, street canopies, wedding stages, balloon birthday walls, yellow haldi backdrops and engagement setups.',
        ogImage: '/uploads/real/real-crimson-arch-chandelier-stage.jpg',
      },
      gallery: {
        pageKey: 'gallery',
        pageLabel: 'Gallery',
        metaTitle: 'Photo Gallery | New Hanuman Decorators',
        metaDescription:
          'View all event decoration & building lighting photos arranged neatly by category.',
        ogImage: '/uploads/lightings/IMG_20261108_230123.jpg',
      },
      contact: {
        pageKey: 'contact',
        pageLabel: 'Contact Us',
        metaTitle: 'Contact Us | New Hanuman Decorators',
        metaDescription:
          'Call, message on WhatsApp, or send your function dates to discuss decoration and lighting.',
        ogImage: '/uploads/real/real-red-rose-gold-arch-stage.jpg',
      },
      faq: {
        pageKey: 'faq',
        pageLabel: 'FAQ',
        metaTitle: 'Frequently Asked Questions | New Hanuman Decorators',
        metaDescription:
          'Simple answers to common questions about booking, building lightings and venue setup.',
        ogImage: '/uploads/real/real-palace-jali-ivory-stage.jpg',
      },
      privacy: {
        pageKey: 'privacy',
        pageLabel: 'Privacy Policy',
        metaTitle: 'Privacy Policy | New Hanuman Decorators',
        metaDescription: 'Privacy details for New Hanuman Decorators.',
      },
      terms: {
        pageKey: 'terms',
        pageLabel: 'Terms & Conditions',
        metaTitle: 'Terms & Conditions | New Hanuman Decorators',
        metaDescription: 'Booking guidelines and terms for New Hanuman Decorators.',
      },
    },

    homepage: {
      heroEyebrow: 'NEW HANUMAN DECORATORS  •  KOLHAPUR  •  न्यू हनुमान डेकोरेटर्स',
      heroHeadline: 'Graceful Decor & Specialty Lightings.',
      heroSubheadline:
        'Known best for building, street & bungalow lightings alongside neat setups for weddings, haldi, simple engagements, and balloon birthdays.',
      heroPrimaryCtaText: 'See Our Work',
      heroPrimaryCtaLink: '/projects',
      heroSecondaryCtaText: 'Book With Us',
      heroSecondaryCtaLink: '#enquiry',
      heroSlides: [
        {
          _id: 'hs_1',
          url: '/uploads/lightings/IMG_20261108_230123.jpg',
          mediaType: 'image',
          caption: 'Our Specialty: Building Swag Lighting',
          order: 0,
        },
        {
          _id: 'hs_2',
          url: '/uploads/real/real-crimson-arch-chandelier-stage.jpg',
          mediaType: 'image',
          caption: 'Red & White Arched Wedding Stage',
          order: 1,
        },
        {
          _id: 'hs_3',
          url: '/uploads/lightings/IMG_20250929_232950.jpg',
          mediaType: 'image',
          caption: 'Starlight Street Overhead Canopy',
          order: 2,
        },
        {
          _id: 'hs_4',
          url: '/uploads/IMG-20260124-WA0037.jpg',
          mediaType: 'image',
          caption: 'Bright Yellow Marigold Haldi Backdrop',
          order: 3,
        },
        {
          _id: 'hs_5',
          url: '/uploads/IMG-20251211-WA0025.jpg',
          mediaType: 'image',
          caption: 'Pastel Balloon & Light-Up Birthday Stage',
          order: 4,
        },
        {
          _id: 'hs_6',
          url: '/uploads/IMG-20260124-WA0020.jpg',
          mediaType: 'image',
          caption: 'Simple White Engagement Sofa Stage',
          order: 5,
        },
      ],

      introEyebrow: 'ABOUT US',
      introHeading: 'Thoughtful Decor, Done Simply & Well.',
      introParagraph1:
        'At New Hanuman Decorators, we believe good decoration should feel warm, clean, and welcoming. Whether it is a traditional wedding mandap, a bright yellow haldi corner at home, a simple engagement sofa stage, or a cheerful balloon setup for your child’s birthday, we put care into every detail.',
      introParagraph2:
        'Based in Kolhapur, our team looks after stage backdrops, fresh flowers, balloons, fabric draping, lighting, and guest seating so you and your family can enjoy the function stress-free.',
      introImageUrl: '/uploads/real/real-night-chandelier-corridor.jpg',
      introCtaText: 'Read Our Story',
      introCtaLink: '/about',

      servicesEyebrow: 'WHAT WE DO',
      servicesHeading: 'Our Decoration & Lighting Services',
      servicesSubtitle:
        'Specialists in Building & Event Lightings along with clean setups for Weddings, Engagements, Birthdays, Haldi & Mehendi, Baby Showers, Corporate Meets, and Festival Pandals.',

      projectsEyebrow: 'RECENT SETUPS',
      projectsHeading: 'Featured Lighting & Event Work',
      projectsSubtitle:
        'Real photos from our specialty building lightings, street canopies, wedding stages, yellow haldi backdrops, balloon birthdays, and engagements.',

      whyChooseEyebrow: 'WHY CHOOSE US',
      whyChooseHeading: 'Simple Promises We Keep',
      whyChooseSubtitle:
        'Honest work, neat finishing, and timely setup for every family and venue.',
      whyChooseItems: [
        {
          _id: 'wc_0',
          title: 'Specialty Building & Street Lightings',
          description:
            'Our strongest expertise: multi-floor showroom swag lighting, wedding home grids, street starlight canopies, and bridge lights.',
          icon: 'Sparkles',
        },
        {
          _id: 'wc_1',
          title: 'Neat & Clean Setup',
          description:
            'Crisp drapes, tidy stages, and balanced flowers without overcrowding your hall or lawn.',
          icon: 'Compass',
        },
        {
          _id: 'wc_2',
          title: 'Custom Themes & Colours',
          description:
            'Yellow haldi drapes, soft pastel engagements, bright balloon birthdays, or classic wedding stages made your way.',
          icon: 'Palette',
        },
        {
          _id: 'wc_3',
          title: 'Fresh Flowers & Warm Lights',
          description:
            'Hand-picked roses, mogra, marigold garlands, and soft lighting that look natural in every photo.',
          icon: 'Sparkles',
        },
        {
          _id: 'wc_4',
          title: 'On-Time Local Team',
          description:
            'Dependable decorators and crew who finish the full venue setup cleanly before your guests arrive.',
          icon: 'Users',
        },
        {
          _id: 'wc_5',
          title: 'Home to Grand Lawn',
          description:
            'Equal care for small home functions, terrace poojas, community halls, and big outdoor lawns.',
          icon: 'HeartHandshake',
        },
        {
          _id: 'wc_6',
          title: 'Complete Venue Support',
          description:
            'Stage, entrance gate, mandap, lighting, dining tables, and seating handled together in one place.',
          icon: 'ShieldCheck',
        },
      ],

      statsEyebrow: 'OUR JOURNEY',
      statsHeading: 'Trusted by Families Across Kolhapur',
      stats: [
        { _id: 'st_1', label: 'Functions & Lightings Done', value: 250, suffix: '+', isPlaceholder: false },
        { _id: 'st_2', label: 'Happy Families', value: 180, suffix: '+', isPlaceholder: false },
        { _id: 'st_3', label: 'Years of Experience', value: 15, suffix: '+', isPlaceholder: false },
        { _id: 'st_4', label: 'Unique Photos Shared', value: 173, suffix: '', isPlaceholder: false },
      ],

      processEyebrow: 'HOW WE WORK',
      processHeading: 'Simple Steps From Idea to Function',
      processSubtitle:
        'We keep planning straightforward and transparent so your event comes together smoothly.',
      processSteps: [
        {
          _id: 'ps_1',
          stepNumber: '01',
          title: 'Tell Us Your Occasion',
          description:
            'Share your date, venue, and the kind of lighting, stage, haldi, or birthday setup you want.',
        },
        {
          _id: 'ps_2',
          stepNumber: '02',
          title: 'Venue Check & Options',
          description:
            'We visit your home, building, hall, or lawn and show simple colour and lighting options within your budget.',
        },
        {
          _id: 'ps_3',
          stepNumber: '03',
          title: 'Timely Venue Setup',
          description:
            'Our team arrives early to put up the lights, backdrop, flowers, balloons, drapes, and seating.',
        },
        {
          _id: 'ps_4',
          stepNumber: '04',
          title: 'Enjoy With Family',
          description:
            'Welcome your guests into a bright, neat space while we handle the finishing touches.',
        },
      ],

      testimonialsEyebrow: 'CLIENT WORDS',
      testimonialsHeading: 'What Families Say About Us',
      testimonialsSubtitle:
        'Warm feedback from families and organizers we have decorated for in and around Kolhapur.',

      enquiryEyebrow: 'GET IN TOUCH',
      enquiryHeading: "Let's Plan Your Event & Lightings.",
      enquirySubtitle:
        'Send us your event date, venue, and type of function or building lighting. We will reply with simple options and estimates.',

      instagramEyebrow: 'INSTAGRAM',
      instagramHeading: 'Follow Our Recent Work.',
      instagramSubtitle:
        'Fresh building lightings, stage photos, yellow haldi backdrops, and balloon setups posted on @new_hanuman_decorators.',
      instagramHandle: '@new_hanuman_decorators',
      instagramImages: [
        { _id: 'ig_1', url: '/uploads/lightings/IMG_20261108_230123.jpg', caption: 'Building U-Swag Warm Lighting' },
        { _id: 'ig_2', url: '/uploads/lightings/IMG_20250929_232950.jpg', caption: 'Street Starlight Canopy' },
        { _id: 'ig_3', url: '/uploads/real/real-crimson-arch-chandelier-stage.jpg', caption: 'Red & White Wedding Stage' },
        { _id: 'ig_4', url: '/uploads/IMG-20260124-WA0037.jpg', caption: 'Yellow Marigold Haldi Wall' },
        { _id: 'ig_5', url: '/uploads/IMG-20251211-WA0025.jpg', caption: 'First Birthday Balloon Setup' },
        { _id: 'ig_6', url: '/uploads/lightings/IMG_20251104_214724.jpg', caption: 'Bridge & Waterfront Lighting' },
        { _id: 'ig_7', url: '/uploads/IMG-20260124-WA0020.jpg', caption: 'Simple White Engagement Stage' },
        { _id: 'ig_8', url: '/uploads/IMG_20260125_090110.jpg', caption: 'Lotus Baby Cradle Setup' },
      ],

      sections: [
        { key: 'hero', label: 'Hero Banner', visible: true, order: 0 },
        { key: 'intro', label: 'About Introduction', visible: true, order: 1 },
        { key: 'services', label: 'Services Showcase', visible: true, order: 2 },
        { key: 'projects', label: 'Featured Work', visible: true, order: 3 },
        { key: 'whyChoose', label: 'Why Choose Us', visible: true, order: 4 },
        { key: 'stats', label: 'Our Numbers', visible: true, order: 5 },
        { key: 'process', label: 'How We Work', visible: true, order: 6 },
        { key: 'testimonials', label: 'Testimonials', visible: true, order: 7 },
        { key: 'enquiry', label: 'Enquiry Form', visible: true, order: 8 },
        { key: 'instagram', label: 'Instagram Showcase', visible: true, order: 9 },
      ],
    },

    about: {
      heroEyebrow: 'OUR STORY',
      heroTitle: 'Simple, Warm Decor & Expert Lightings',
      heroSubtitle:
        'Based in Kolhapur, New Hanuman Decorators is best known for building, home & street lightings alongside neat setups for weddings, haldi, birthdays, and family functions.',
      heroImageUrl: '/uploads/real/real-palace-jali-ivory-stage.jpg',
      storyHeading: 'Honest Craftsmanship for Every Family',
      storyImageUrl: '/uploads/lightings/IMG_20261108_230123.jpg',
      storyContent:
        'New Hanuman Decorators started in Kolhapur with a simple goal: to decorate every family function neatly, on time, and without stress. Alongside wedding mandaps, haldi backdrops, engagement stages, and birthday balloons, decorative lighting is our strongest craft — from wedding home grids and hotel facades to full street starlight canopies.\n\nOur crew handles woodwork panels, clean draping, outdoor LED string work, fresh flowers, balloons, red carpets, and dining seating directly in-house so every setup stays affordable, orderly, and reliable.',
      missionHeading: 'Our Purpose',
      missionText:
        'To brighten every home, building, and celebration hall with clean lighting, fresh flowers, neat fabric work, and calm, punctual service.',
      visionHeading: 'What Guides Us',
      visionText:
        'Simple communication, fair work, and dependable execution that makes guests feel welcome.',
      expertiseHeading: 'What We Handle',
      expertiseItems: [
        {
          _id: 'ex_1',
          title: 'Building, Bungalow & Street Lightings (Our Specialty)',
          description:
            'Full multi-story U-swag curtains, wedding house diamond nets, showroom illumination, street overhead starlight canopies, and bridge lighting.',
        },
        {
          _id: 'ex_2',
          title: 'Wedding Mandaps & Stage Backdrops',
          description:
            'Carved jali stages, white and red floral arches, banana-leaf wedding mandaps, and neat lawn setups.',
        },
        {
          _id: 'ex_3',
          title: 'Bright Yellow Haldi & Home Rituals',
          description:
            'Yellow marigold walls, sunny home tents, brass lamp corners, and traditional mogra backdrops.',
        },
        {
          _id: 'ex_4',
          title: 'Balloon Birthdays & Simple Engagements',
          description:
            'Colourful balloon arches, light-up name/ONE marquees, and clean, sober white engagement stages.',
        },
      ],
      teamHeading: 'Our Team & Crew',
      teamSubtitle: 'Dedicated lighting technicians, decorators, flower artists, and setup crew.',
      teamMembers: [
        {
          _id: 'tm_1',
          name: 'Decorative & Building Lighting Crew',
          role: 'Our Specialty Team',
          bio: 'Skilled in safe high-facade string rigging, diamond light grids, hotel facades, and starlight street canopies.',
          imageUrl: '/uploads/lightings/IMG_20261108_230123.jpg',
        },
        {
          _id: 'tm_2',
          name: 'Floral, Drape & Balloon Team',
          role: 'Stage & Backdrop Styling',
          bio: 'Preparing fresh marigold walls, rose garlands, crisp satin curtains, and balloon arches.',
          imageUrl: '/uploads/IMG-20251211-WA0025.jpg',
        },
        {
          _id: 'tm_3',
          name: 'Tent, Seating & Setup Crew',
          role: 'Venue Setup & Handover',
          bio: 'Setting up safe platforms, shade canopies, guest tables, and warm spotlights on schedule.',
          imageUrl: '/uploads/IMG-20260124-WA0037.jpg',
        },
      ],
    },

    services: [
      {
        _id: 'srv_0',
        title: 'Building, Street & Event Lightings (Our Specialty)',
        slug: 'building-street-event-lightings',
        category: 'Lightings',
        shortDescription:
          'Our best-known craft: wedding home light grids, showroom & hotel facades, full street starlight canopies, and entrance walkways.',
        detailedDescription:
          'Decorative lighting is our core strength in Kolhapur. We light up residential marriage bungalows, multi-story commercial buildings, hotels, wide bazaar streets, garden plazas, riverfront bridges, and wedding reception walkways with neat, warm golden U-swag drapes, starlight overhead nets, globe lanterns, and heritage color washes.',
        coverImageUrl: '/uploads/lightings/IMG_20261108_230123.jpg',
        galleryImages: categorySamples('Lightings', 16, '/uploads/lightings/IMG_20261108_230123.jpg'),
        features: [
          'Full multi-story building U-swag & pixel outline lighting',
          'Wedding bungalow diamond-net & terrace fairy lights',
          'Street & chowk overhead starlight nets with globe lanterns',
          'Hall entrance fairy-light curtains, trees & bridge lighting',
        ],
        isPublished: true,
        isFeatured: true,
        displayOrder: 0,
      },
      {
        _id: 'srv_1',
        title: 'Wedding Stage Decors & Mandaps',
        slug: 'royal-wedding-mandap-stage-architecture',
        category: 'Weddings',
        shortDescription:
          'Classic crimson-and-white stages, carved ivory jali backdrops, outdoor mandaps, and fresh banana-leaf rituals.',
        detailedDescription:
          'Complete wedding and reception stage decoration for indoor halls and outdoor lawns — including arched backdrops, carved mandaps, red-carpet aisles, and coordinated guest seating.',
        coverImageUrl: '/uploads/real/real-crimson-arch-chandelier-stage.jpg',
        galleryImages: categorySamples('Weddings', 12, '/uploads/real/real-crimson-arch-chandelier-stage.jpg'),
        features: [
          'Arched wedding and reception stages with couple sofa',
          'Traditional banana-leaf, mogra & carved jali mandaps',
          'Fresh red or pastel flower borders & chandelier lighting',
          'Matched red-carpet aisle and covered guest chairs',
        ],
        isPublished: true,
        isFeatured: true,
        displayOrder: 0,
      },
      {
        _id: 'srv_2',
        title: 'Simple & Sober Engagement Stages',
        slug: 'engagement-ring-ceremony-couple-lounge',
        category: 'Engagements',
        shortDescription:
          'Clean white arches, soft pastel pleats, floral ring backdrops, and cozy couple sofa stages.',
        detailedDescription:
          'Clean, understated setups made for ring ceremonies and intimate family get-togethers. Choose soft white drapes, green floral rings, or warm gold arches without heavy clutter.',
        coverImageUrl: '/uploads/IMG-20260124-WA0020.jpg',
        galleryImages: categorySamples('Engagements', 12, '/uploads/IMG-20260124-WA0020.jpg'),
        features: [
          'Simple white pleated or arched stages with fresh blooms',
          'Custom couple initials ring & tidy sofa seating',
          'Soft pastel peach, ivory or golden glow palettes',
          'Ideal for small banquet halls and evening lawns',
        ],
        isPublished: true,
        isFeatured: true,
        displayOrder: 1,
      },
      {
        _id: 'srv_3',
        title: 'Balloon Birthday & Milestone Stages',
        slug: 'bespoke-birthday-party-milestone-styling',
        category: 'Birthdays',
        shortDescription:
          'Colourful balloon arches, glowing ONE & name marquees, cartoon walls, and 25th jubilee balloon backdrops.',
        detailedDescription:
          'Joyful birthday decoration built around organic balloon arches, rainbow balloon tunnels, teddy & fairy-tale cutouts, glowing ONE/name letters, and neat shimmer curtains.',
        coverImageUrl: '/uploads/IMG-20251211-WA0025.jpg',
        galleryImages: categorySamples('Birthdays', 14, '/uploads/IMG-20251211-WA0025.jpg'),
        features: [
          'Pastel, rainbow, blue-white or black-gold balloon arches',
          'Light-up ONE and custom name marquee letters',
          'Themed cutouts, cloud walls & balloon entrance gates',
          'Clean balloon & curtain stages for 25th/50th anniversaries',
        ],
        isPublished: true,
        isFeatured: true,
        displayOrder: 2,
      },
      {
        _id: 'srv_4',
        title: 'Yellow Haldi & Mehendi Setups',
        slug: 'haldi-mehendi-garden-sangeet-lounges',
        category: 'Haldi & Mehendi',
        shortDescription:
          'Bright yellow marigold walls, yellow-and-white home tents, sunflower corners, and wooden garden setups.',
        detailedDescription:
          'Sunny, festive setups in fresh marigold yellow, banana leaves, and warm string lights — whether you are hosting haldi at home, on a terrace, or in a garden courtyard.',
        coverImageUrl: '/uploads/IMG-20260124-WA0037.jpg',
        galleryImages: categorySamples('Haldi & Mehendi', 14, '/uploads/IMG-20260124-WA0037.jpg'),
        features: [
          'Fresh yellow genda phool curtains & banana-leaf walls',
          'Simple yellow-and-white home lane & terrace shade tents',
          'Sunflower, floral umbrella & round ring haldi seats',
          'Warm wooden slat & fairy-light garden setups',
        ],
        isPublished: true,
        isFeatured: true,
        displayOrder: 3,
      },
      {
        _id: 'srv_5',
        title: 'Baby Shower & Cradle Naming Setups',
        slug: 'baby-shower-naming-ceremony-decor',
        category: 'Baby Showers',
        shortDescription:
          'Golden palna cradles, lotus backdrops, soft pink rose canopies, and neat naming photo frames.',
        detailedDescription:
          'Warm, calm daytime setups in blush pink, peach, and cream — featuring lotus painted panels, golden cradle (palna) arrangements, and clean floral frames for home or hall.',
        coverImageUrl: '/uploads/IMG_20260125_090110.jpg',
        galleryImages: categorySamples('Baby Showers', 10, '/uploads/IMG_20260125_090110.jpg'),
        features: [
          'Golden baby cradle (palna) with lotus curtain backdrop',
          'Ivory sculpted lotus centerpiece & blush rose garlands',
          'Compact white & pink flower frame for naming photos',
          'Peaceful pastel colours suited for morning ceremonies',
        ],
        isPublished: true,
        isFeatured: true,
        displayOrder: 4,
      },
      {
        _id: 'srv_6',
        title: 'Corporate Events, Dining & Seminars',
        slug: 'corporate-parties-galas-brand-launches',
        category: 'Corporate Parties',
        shortDescription:
          'Round-table dining halls, hotel ballrooms, red stage platforms, buffet tents, and truss lighting.',
        detailedDescription:
          'Clean, practical setup for company dinners, award evenings, conferences, and community feasts — with dressed round tables, clean buffet counters, truss rigs, and flat podium platforms.',
        coverImageUrl: '/uploads/IMG_20261024_113621.jpg',
        galleryImages: categorySamples('Corporate Parties', 12, '/uploads/IMG_20261024_113621.jpg'),
        features: [
          'Gold, white, yellow or maroon round dining table setups',
          'Modular red-skirted conference & award riser stages',
          'Long covered buffet & hospitality dining halls',
          'Outdoor truss lighting and neat rows of guest seating',
        ],
        isPublished: true,
        isFeatured: true,
        displayOrder: 5,
      },
      {
        _id: 'srv_7',
        title: 'VIP Entries & Chandelier Walkways',
        slug: 'vip-events-private-soirees-special-entries',
        category: 'VIP Events',
        shortDescription:
          'White draped chandelier tunnels, mirror walkways, red-carpet entries, and plush front-row sofa seating.',
        detailedDescription:
          'Memorable entrance walkways lined with white drapes, hanging crystal chandeliers, mirror floors, cold sparklers, and comfortable VIP guest sofas.',
        coverImageUrl: '/uploads/real/real-night-chandelier-corridor.jpg',
        galleryImages: categorySamples('VIP Events', 12, '/uploads/real/real-night-chandelier-corridor.jpg'),
        features: [
          'White drape corridors lit with crystal chandeliers',
          'Mirror aisle runners & checkered evening party floors',
          'Cushioned white VIP sofa seating along the lawn aisle',
          'Special cold-sparkler entry & green floral pillars',
        ],
        isPublished: true,
        isFeatured: false,
        displayOrder: 6,
      },
      {
        _id: 'srv_8',
        title: 'Festival Mandaps, Pandals & Pooja Altars',
        slug: 'ganpati-pooja-festival-mandap-decor',
        category: 'Festival Decor',
        shortDescription:
          'Colourful courtyard canopies, Ganpati carved altars, home pooja setups, and shaded pandals.',
        detailedDescription:
          'Traditional and cheerful pandal canopies for Ganpati, housewarmings, street functions, and family poojas — pairing bright pleated tents with carved wooden altars and mogra garlands.',
        coverImageUrl: '/uploads/real/real-ganpati-altar.jpg',
        galleryImages: categorySamples('Festival Decor', 12, '/uploads/real/real-ganpati-altar.jpg'),
        features: [
          'Carved wooden jali Ganpati & Pooja shrine backdrops',
          'Bright pink, yellow & multi-colour pleated tent ceilings',
          'Clean residential shade pandals & patterned walkway carpets',
          'Fresh banana-leaf framing & traditional brass lamps',
        ],
        isPublished: true,
        isFeatured: false,
        displayOrder: 7,
      },
    ],

    projects: [
      {
        _id: 'prj_0',
        title: 'Commercial Building, Showroom & Home Lightings',
        slug: 'building-showroom-home-facade-lightings',
        category: 'Lightings',
        location: 'Kolhapur & Surrounding Markets',
        eventDate: 'Our Specialty',
        shortDescription: 'Multi-floor U-swag light curtains, hotel facades, showroom drops and wedding home grids.',
        description:
          'Our signature lighting work across Kolhapur — dressing multi-story commercial buildings, hotels, restaurants, and family marriage bungalows with crisp golden U-swag drapes, warm linear outlines, and full diamond fairy-light nets.',
        coverImageUrl: '/uploads/lightings/IMG_20261108_230123.jpg',
        images: categorySamples('Lightings', 14, '/uploads/lightings/IMG_20261108_230123.jpg'),
        layoutSize: 'wide',
        isPublished: true,
        isFeatured: true,
        displayOrder: 0,
      },
      {
        _id: 'prj_9',
        title: 'Starlight Street Canopies & Bridge Illumination',
        slug: 'street-canopies-circle-bridge-lightings',
        category: 'Lightings',
        location: 'Bazaars, Chowks & Plazas',
        eventDate: 'Festive & Wedding Canopies',
        shortDescription: 'Overhead fairy-light street nets, hanging globe lanterns, park circles and bridge beam lights.',
        description:
          'Complete overhead street lighting and waterfront beam setups — covering market lanes, public squares, wedding driveways, and bridge arches in bright starlight nets and hanging lanterns.',
        coverImageUrl: '/uploads/lightings/IMG_20250929_232950.jpg',
        images: categorySamples('Lightings', 14, '/uploads/lightings/IMG_20250929_232950.jpg').reverse(),
        layoutSize: 'portrait',
        isPublished: true,
        isFeatured: true,
        displayOrder: 1,
      },
      {
        _id: 'prj_1',
        title: 'Red Velvet & White Arched Wedding Stages',
        slug: 'crimson-velvet-chandelier-arch-reception',
        category: 'Weddings',
        location: 'Kolhapur Marriage Halls & Lawns',
        eventDate: 'Wedding Season',
        shortDescription: 'Traditional and evening arched wedding stages with chandeliers and fresh floral borders.',
        description:
          'Real wedding and reception stages styled across Kolhapur — uniting crisp white arches, red rose frames, banana-leaf morning mandaps, and chandelier backdrops.',
        coverImageUrl: '/uploads/real/real-crimson-arch-chandelier-stage.jpg',
        images: categorySamples('Weddings', 14, '/uploads/real/real-crimson-arch-chandelier-stage.jpg'),
        layoutSize: 'wide',
        isPublished: true,
        isFeatured: true,
        displayOrder: 2,
      },
      {
        _id: 'prj_2',
        title: 'Balloon Arches & Kids Birthday Stages',
        slug: 'pastel-geometric-milestone-birthday-lounge',
        category: 'Birthdays',
        location: 'Banquet Halls & Lawns, Kolhapur',
        eventDate: 'Birthday Setups',
        shortDescription: 'Bright balloon rings, glowing ONE marquees, shimmer walls and themed kid stages.',
        description:
          'Every birthday balloon style from first birthday glowing ONE lights, teddy cutouts, rainbow balloon tunnels and cartoon walls to champagne & pearl balloon backdrops for 25th milestones.',
        coverImageUrl: '/uploads/IMG-20251211-WA0025.jpg',
        images: categorySamples('Birthdays', 14, '/uploads/IMG-20251211-WA0025.jpg'),
        layoutSize: 'landscape',
        isPublished: true,
        isFeatured: true,
        displayOrder: 3,
      },
      {
        _id: 'prj_3',
        title: 'Simple White & Floral Engagement Setups',
        slug: 'golden-led-halo-crimson-rose-engagement',
        category: 'Engagements',
        location: 'Halls & Garden Lawns',
        eventDate: 'Ring Ceremonies',
        shortDescription: 'Sober white pleated backdrops, clean arched frames, floral rings and couple sofas.',
        description:
          'Calm, tasteful engagement stages that keep the focus on the couple — featuring simple white multi-arch panels, monogram rings, peach pleats, and rose garlands.',
        coverImageUrl: '/uploads/IMG-20260124-WA0020.jpg',
        images: categorySamples('Engagements', 14, '/uploads/IMG-20260124-WA0020.jpg'),
        layoutSize: 'landscape',
        isPublished: true,
        isFeatured: true,
        displayOrder: 4,
      },
      {
        _id: 'prj_4',
        title: 'Yellow Marigold & Sunny Home Haldi Setups',
        slug: 'sunny-yellow-haldi-courtyard-setups',
        category: 'Haldi & Mehendi',
        location: 'Homes, Courtyards & Gardens',
        eventDate: 'Haldi Ceremonies',
        shortDescription: 'Bright yellow marigold curtains, banana-leaf walls, haldi bowls and sunny shade tents.',
        description:
          'Everything yellow and cheerful for Haldi & Mehendi — from simple home doorway yellow tents and sunflower walls to marigold rings and brass lamp courtyard frames.',
        coverImageUrl: '/uploads/IMG-20260124-WA0037.jpg',
        images: categorySamples('Haldi & Mehendi', 14, '/uploads/IMG-20260124-WA0037.jpg'),
        layoutSize: 'portrait',
        isPublished: true,
        isFeatured: true,
        displayOrder: 5,
      },
      {
        _id: 'prj_5',
        title: 'Cradle Naming & Pastel Lotus Baby Showers',
        slug: 'sculpted-ivory-lotus-baby-shower-stage',
        category: 'Baby Showers',
        location: 'Banquet Halls & Family Homes',
        eventDate: 'Baby Showers',
        shortDescription: 'Traditional palna cradle setups, lotus backdrops and soft blush pink floral frames.',
        description:
          'Gentle pink, ivory and sage backdrops created for baby showers and naming ceremonies — including golden cradle setups, sculpted lotus stages and blush floral photo frames.',
        coverImageUrl: '/uploads/IMG_20260125_090110.jpg',
        images: categorySamples('Baby Showers', 12, '/uploads/IMG_20260125_090110.jpg'),
        layoutSize: 'landscape',
        isPublished: true,
        isFeatured: true,
        displayOrder: 6,
      },
      {
        _id: 'prj_6',
        title: 'Ballroom Round Tables & Event Staging',
        slug: 'marble-panel-truss-gala-corporate-night',
        category: 'Corporate Parties',
        location: 'Hotels & Convention Lawns',
        eventDate: 'Gatherings & Meets',
        shortDescription: 'Covered round dining tables, conference red risers, truss lighting and buffet tents.',
        description:
          'Clean dining and stage arrangements for corporate meets, group lunches, seminars, and large banquet dinners across indoor ballrooms and outdoor lawns.',
        coverImageUrl: '/uploads/IMG_20261024_113621.jpg',
        images: categorySamples('Corporate Parties', 14, '/uploads/IMG_20261024_113621.jpg'),
        layoutSize: 'wide',
        isPublished: true,
        isFeatured: true,
        displayOrder: 7,
      },
      {
        _id: 'prj_7',
        title: 'Chandelier Corridors & VIP Walkways',
        slug: 'twilight-crystal-chandelier-vip-walkway',
        category: 'VIP Events',
        location: 'Garden Estates, Kolhapur',
        eventDate: 'Evening Walkways',
        shortDescription: 'Lit white chandelier tunnels, mirror aisles, sparkler stages and front VIP sofas.',
        description:
          'Dramatic yet tasteful entrance corridors lined with white fabric ceiling drapes, crystal chandeliers, cushioned VIP sofas, and warm fairy lights.',
        coverImageUrl: '/uploads/real/real-night-chandelier-corridor.jpg',
        images: categorySamples('VIP Events', 12, '/uploads/real/real-night-chandelier-corridor.jpg'),
        layoutSize: 'portrait',
        isPublished: true,
        isFeatured: false,
        displayOrder: 8,
      },
      {
        _id: 'prj_8',
        title: 'Festive Pandals & Traditional Pooja Altars',
        slug: 'heritage-ganpati-pooja-temple-altar',
        category: 'Festival Decor',
        location: 'Courtyards & Street Mandaps',
        eventDate: 'Festivals & Poojas',
        shortDescription: 'Bright pleated street canopies, shaded courtyard tents and carved Ganpati shrines.',
        description:
          'Colourful courtyard canopies and peaceful traditional altars arranged with mogra strings, banana leaves, and neat carpeting for neighbourhood festivals and home poojas.',
        coverImageUrl: '/uploads/real/real-ganpati-altar.jpg',
        images: categorySamples('Festival Decor', 12, '/uploads/real/real-ganpati-altar.jpg'),
        layoutSize: 'landscape',
        isPublished: true,
        isFeatured: false,
        displayOrder: 9,
      },
    ],

    gallery: FULL_GALLERY_CATALOG,

    testimonials: [
      {
        _id: 'tes_0',
        customerName: 'Naivedyam & Market Committee',
        eventType: 'Lightings • Building & Street Canopy',
        eventDate: 'Kolhapur',
        rating: 5,
        review:
          'Their outdoor U-swag building lighting and full street starlight canopy turned the entire block bright and welcoming. Clean wiring and timely work.',
        customerPhotoUrl: '/uploads/lightings/IMG_20261108_230123.jpg',
        isPublished: true,
        displayOrder: 0,
      },
      {
        _id: 'tes_1',
        customerName: 'Patil Family',
        eventType: 'Weddings • Stage & Mandap',
        eventDate: 'Kolhapur',
        rating: 5,
        review:
          'Everything from our morning banana-leaf mandap to the evening arched reception stage was neat, clean, and ready well on time.',
        customerPhotoUrl: '/uploads/real/real-crimson-arch-chandelier-stage.jpg',
        isPublished: true,
        displayOrder: 1,
      },
      {
        _id: 'tes_2',
        customerName: 'Deshmukh Family',
        eventType: 'Haldi & Engagements',
        eventDate: 'Kolhapur',
        rating: 5,
        review:
          'We wanted a bright yellow marigold haldi corner at home and a simple white sofa stage for the engagement. Both setups came out lovely in photos.',
        customerPhotoUrl: '/uploads/IMG-20260124-WA0037.jpg',
        isPublished: true,
        displayOrder: 2,
      },
      {
        _id: 'tes_3',
        customerName: 'Joshi Family',
        eventType: 'First Birthday • Balloons',
        eventDate: 'Kolhapur',
        rating: 5,
        review:
          'The pastel balloon arch and glowing ONE stage made our baby’s first birthday so cheerful. Kids and relatives loved taking pictures there.',
        customerPhotoUrl: '/uploads/IMG-20251211-WA0025.jpg',
        isPublished: true,
        displayOrder: 3,
      },
      {
        _id: 'tes_4',
        customerName: 'Kulkarni Family',
        eventType: 'Baby Shower & Cradle',
        eventDate: 'Kolhapur',
        rating: 5,
        review:
          'Soft lotus curtains with the golden cradle looked peaceful and simple. Very polite team and fair pricing.',
        customerPhotoUrl: '/uploads/IMG_20260125_090110.jpg',
        isPublished: true,
        displayOrder: 4,
      },
    ],

    faqs: [
      {
        _id: 'faq_0',
        question: 'Do you do building, bungalow, and street lighting separately without full hall decor?',
        answer:
          'Yes! Lightings are our core specialty. You can book us purely for wedding bungalow illumination, commercial showrooms, hotels, Diwali building lighting, or overhead street starlight canopies.',
        category: 'Lightings',
        displayOrder: 0,
        isPublished: true,
      },
      {
        _id: 'faq_1',
        question: 'What kind of functions do you decorate?',
        answer:
          'We handle Building & Street Lightings, Weddings, Engagements, Balloon Birthdays, Yellow Haldi & Mehendi, Baby Showers & Naming Cradles, Corporate Dinners/Meets, VIP Walkways, and Festival Pandals.',
        category: 'Services',
        displayOrder: 1,
        isPublished: true,
      },
      {
        _id: 'faq_2',
        question: 'Do you do simple small home functions as well as big lawn stages?',
        answer:
          'Yes. Whether it is a small haldi canopy at home, home wedding lights, a simple engagement sofa backdrop, or a wide lawn wedding stage, we adjust the size and setup to match your space.',
        category: 'Booking',
        displayOrder: 2,
        isPublished: true,
      },
      {
        _id: 'faq_3',
        question: 'Can we choose balloon colours, flower types, or lighting styles from your photos?',
        answer:
          'Yes! You can pick any stage, building lighting look, haldi corner, or balloon arch from our Gallery and tell us your colour choice or name/number letters.',
        category: 'Customization',
        displayOrder: 3,
        isPublished: true,
      },
      {
        _id: 'faq_4',
        question: 'Do you also arrange dining tables, guest chairs, and tents?',
        answer:
          'Yes. Along with lighting, stage and entrance decor, we arrange round dining tables, buffet counters, covered guest chairs, red carpets, and courtyard shade pandals.',
        category: 'Setup',
        displayOrder: 4,
        isPublished: true,
      },
      {
        _id: 'faq_5',
        question: 'Which areas do you serve?',
        answer:
          'We are based in Kolhapur and decorate weddings, buildings, family functions, and events in Kolhapur and nearby cities across Maharashtra.',
        category: 'Locations',
        displayOrder: 5,
        isPublished: true,
      },
    ],

    enquiries: [
      {
        _id: 'enq_1',
        customerName: 'Vikram Sawant',
        mobileNumber: '+91 98234 56120',
        email: 'vikram.sawant@example.com',
        eventType: 'Weddings',
        eventDate: '2026-12-18',
        eventLocation: 'Kolhapur Heritage Lawns',
        budget: 'Standard Wedding Package',
        requirements: 'Interested in the Red Velvet & White Arched Stage with entrance walkway.',
        status: 'New',
        internalNotes: 'Follow up on hall dimensions.',
        sourcePage: 'homepage',
        createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
      },
      {
        _id: 'enq_2',
        customerName: 'Sneha Patil',
        mobileNumber: '+91 97650 11223',
        email: 'sneha.p@example.com',
        eventType: 'Birthdays',
        eventDate: '2026-12-24',
        eventLocation: 'Kolhapur Banquet Hall',
        budget: 'First Birthday Balloon Setup',
        requirements: 'Pastel balloon arch with glowing ONE letters and teddy backdrop.',
        status: 'Contacted',
        internalNotes: 'Shared 3 balloon backdrop options on WhatsApp.',
        sourcePage: 'gallery',
        createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
      },
      {
        _id: 'enq_3',
        customerName: 'Neha Kulkarni',
        mobileNumber: '+91 98901 44556',
        email: 'neha.k@example.com',
        eventType: 'Haldi & Mehendi',
        eventDate: '2026-12-12',
        eventLocation: 'Home Courtyard, Kolhapur',
        budget: 'Home Haldi Setup',
        requirements: 'Yellow marigold backdrop with yellow & white entrance tent for morning haldi.',
        status: 'Converted',
        internalNotes: 'Confirmed morning setup at 7:00 AM.',
        sourcePage: 'contact-page',
        createdAt: new Date(Date.now() - 86400000 * 8).toISOString(),
      },
    ],
  };
}

function readState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.homepage && Array.isArray(parsed.services)) {
        return parsed;
      }
    }
  } catch {
    // ignore corrupted storage
  }
  const initial = createInitialState();
  writeState(initial);
  return initial;
}

function writeState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
  return state;
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read media file'));
    reader.readAsDataURL(file);
  });
}

function getLocalAdminSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setLocalAdminSession(admin) {
  try {
    if (admin) localStorage.setItem(SESSION_KEY, JSON.stringify(admin));
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
}

export const localStore = {
  resetToDefaults() {
    const fresh = createInitialState();
    return writeState(fresh);
  },

  // Public endpoints
  getBootstrap() {
    const s = readState();
    return {
      settings: s.settings,
      navigation: [...s.navigation].filter((n) => n.isVisible !== false).sort((a, b) => a.displayOrder - b.displayOrder),
      seo: s.seo,
    };
  },

  getHomepage() {
    const s = readState();
    return {
      content: s.homepage,
      services: s.services.filter((x) => x.isPublished !== false).sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)),
      projects: s.projects.filter((x) => x.isPublished !== false).sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)),
      testimonials: s.testimonials.filter((x) => x.isPublished !== false).sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)),
      gallery: s.gallery.filter((x) => x.isPublished !== false).sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)),
    };
  },

  getAbout() {
    const s = readState();
    return {
      about: s.about,
      whyChoose: {
        whyChooseEyebrow: s.homepage.whyChooseEyebrow,
        whyChooseHeading: s.homepage.whyChooseHeading,
        whyChooseSubtitle: s.homepage.whyChooseSubtitle,
        whyChooseItems: s.homepage.whyChooseItems,
      },
    };
  },

  getServices(category) {
    const s = readState();
    const list = s.services
      .filter((x) => x.isPublished !== false)
      .filter((x) => !category || category === 'All' || x.category === category)
      .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    return { services: list };
  },

  getServiceBySlug(slug) {
    const s = readState();
    const service = s.services.find((x) => x.slug === slug && x.isPublished !== false);
    if (!service) throw new Error('Service not found.');
    const related = s.services
      .filter((x) => x.isPublished !== false && x._id !== service._id)
      .slice(0, 3);
    return { service, related };
  },

  getProjects(category) {
    const s = readState();
    const list = s.projects
      .filter((x) => x.isPublished !== false)
      .filter((x) => !category || category === 'All' || x.category === category)
      .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    return { projects: list };
  },

  getProjectBySlug(slug) {
    const s = readState();
    const project = s.projects.find((x) => x.slug === slug && x.isPublished !== false);
    if (!project) throw new Error('Project not found.');
    let related = s.projects.filter(
      (x) => x.isPublished !== false && x._id !== project._id && x.category === project.category
    );
    if (related.length < 3) {
      const extra = s.projects.filter(
        (x) =>
          x.isPublished !== false &&
          x._id !== project._id &&
          !related.some((r) => r._id === x._id)
      );
      related = [...related, ...extra];
    }
    return { project, related: related.slice(0, 3) };
  },

  getGallery(category) {
    const s = readState();
    const images = s.gallery
      .filter((x) => x.isPublished !== false)
      .filter((x) => !category || category === 'All' || x.category === category)
      .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    return { images };
  },

  getTestimonials() {
    const s = readState();
    return {
      testimonials: s.testimonials
        .filter((x) => x.isPublished !== false)
        .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)),
    };
  },

  getFAQs() {
    const s = readState();
    return {
      faqs: s.faqs
        .filter((x) => x.isPublished !== false)
        .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)),
    };
  },

  submitEnquiry(payload) {
    const s = readState();
    const entry = {
      _id: makeId('enq'),
      ...payload,
      status: 'New',
      adminNotes: '',
      createdAt: new Date().toISOString(),
    };
    s.enquiries.unshift(entry);
    writeState(s);
    return {
      success: true,
      message: 'Thank you! Your consultation request has been saved in Studio Enquiries.',
      data: { enquiryId: entry._id },
    };
  },

  // Auth (Frontend Studio Session)
  login(payload = {}) {
    const email = (payload.email || 'owner@newhanumandecorators.com').trim();
    const admin = {
      _id: 'admin_local_owner',
      name: 'Studio Owner (Frontend CMS)',
      email,
      role: 'owner',
      mode: 'local',
    };
    setLocalAdminSession(admin);
    return { admin };
  },

  logout() {
    setLocalAdminSession(null);
    return { success: true };
  },

  getMe() {
    const admin = getLocalAdminSession();
    if (!admin) throw new Error('Not signed in');
    return { admin };
  },

  changePassword() {
    return { success: true, message: 'Password updated for local studio session.' };
  },

  forgotPassword() {
    return { success: true, message: 'Studio preview mode: sign in directly from the login form.' };
  },

  resetPassword() {
    return { success: true };
  },

  // Dashboard
  getDashboard() {
    const s = readState();
    const statuses = ['New', 'Contacted', 'Follow-up', 'Converted', 'Closed'];
    const statusBreakdown = statuses
      .map((st) => ({
        status: st,
        count: s.enquiries.filter((e) => e.status === st).length,
      }))
      .filter((x) => x.count > 0);

    const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyTrends = months.map((label, idx) => ({
      label,
      count: idx === months.length - 1 ? s.enquiries.length : [2, 3, 4, 3, 5][idx] || 2,
    }));

    return {
      counts: {
        totalEnquiries: s.enquiries.length,
        newEnquiries: s.enquiries.filter((e) => e.status === 'New').length,
        totalProjects: s.projects.length,
        totalServices: s.services.length,
        totalGalleryImages: s.gallery.length,
        publishedTestimonials: s.testimonials.filter((t) => t.isPublished !== false).length,
      },
      monthlyTrends,
      statusBreakdown,
      recentEnquiries: s.enquiries.slice(0, 5),
      recentProjects: s.projects.slice(0, 5),
      storageMode: 'local-studio',
    };
  },

  // Homepage / About / Settings
  getAdminHomepage() {
    return { content: readState().homepage };
  },
  updateHomepage(payload) {
    const s = readState();
    s.homepage = { ...s.homepage, ...payload };
    writeState(s);
    return { content: s.homepage };
  },

  getAdminAbout() {
    return { about: readState().about };
  },
  updateAbout(payload) {
    const s = readState();
    s.about = { ...s.about, ...payload };
    writeState(s);
    return { about: s.about };
  },

  getSettings() {
    return { settings: readState().settings };
  },
  updateSettings(payload) {
    const s = readState();
    s.settings = { ...s.settings, ...payload };
    writeState(s);
    return { settings: s.settings };
  },

  // Media (Browser Data URL preview)
  async uploadSingle(file) {
    const url = await fileToDataUrl(file);
    return {
      url,
      publicId: makeId('media'),
      mediaType: file.type?.startsWith('video') ? 'video' : 'image',
    };
  },
  async uploadMultiple(files) {
    const list = await Promise.all(
      Array.from(files).map(async (f) => ({
        url: await fileToDataUrl(f),
        publicId: makeId('media'),
        mediaType: f.type?.startsWith('video') ? 'video' : 'image',
      }))
    );
    return { files: list };
  },
  deleteMedia() {
    return { success: true };
  },

  // Services CRUD
  listServices() {
    return { services: [...readState().services].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)) };
  },
  createService(payload) {
    const s = readState();
    const item = {
      ...payload,
      _id: makeId('srv'),
      slug: payload.slug || slugify(payload.title),
      displayOrder: s.services.length,
    };
    s.services.push(item);
    writeState(s);
    return { service: item };
  },
  updateService(id, payload) {
    const s = readState();
    s.services = s.services.map((x) =>
      x._id === id ? { ...x, ...payload, slug: payload.slug || slugify(payload.title || x.title) } : x
    );
    writeState(s);
    return { service: s.services.find((x) => x._id === id) };
  },
  deleteService(id) {
    const s = readState();
    s.services = s.services.filter((x) => x._id !== id);
    writeState(s);
    return { success: true };
  },
  reorderServices(orderedIds) {
    const s = readState();
    const map = new Map(s.services.map((x) => [x._id, x]));
    s.services = orderedIds
      .map((id, idx) => (map.has(id) ? { ...map.get(id), displayOrder: idx } : null))
      .filter(Boolean);
    writeState(s);
    return { services: s.services };
  },

  // Projects CRUD
  listProjects() {
    return { projects: [...readState().projects].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)) };
  },
  createProject(payload) {
    const s = readState();
    const item = {
      ...payload,
      _id: makeId('prj'),
      slug: payload.slug || slugify(payload.title),
      displayOrder: s.projects.length,
    };
    s.projects.push(item);
    writeState(s);
    return { project: item };
  },
  updateProject(id, payload) {
    const s = readState();
    s.projects = s.projects.map((x) =>
      x._id === id ? { ...x, ...payload, slug: payload.slug || slugify(payload.title || x.title) } : x
    );
    writeState(s);
    return { project: s.projects.find((x) => x._id === id) };
  },
  deleteProject(id) {
    const s = readState();
    s.projects = s.projects.filter((x) => x._id !== id);
    writeState(s);
    return { success: true };
  },
  reorderProjects(orderedIds) {
    const s = readState();
    const map = new Map(s.projects.map((x) => [x._id, x]));
    s.projects = orderedIds
      .map((id, idx) => (map.has(id) ? { ...map.get(id), displayOrder: idx } : null))
      .filter(Boolean);
    writeState(s);
    return { projects: s.projects };
  },

  // Gallery CRUD
  listGallery(params = {}) {
    const s = readState();
    let list = [...s.gallery].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    if (params.category && params.category !== 'All') {
      list = list.filter((x) => x.category === params.category);
    }
    if (params.search) {
      const q = params.search.toLowerCase();
      list = list.filter(
        (x) =>
          (x.title || '').toLowerCase().includes(q) ||
          (x.category || '').toLowerCase().includes(q) ||
          (x.description || '').toLowerCase().includes(q)
      );
    }
    return { images: list };
  },
  createGallery(payload) {
    const s = readState();
    const item = { ...payload, _id: makeId('gal') };
    s.gallery.unshift(item);
    writeState(s);
    return { image: item };
  },
  createGalleryBulk(items) {
    const s = readState();
    const created = items.map((it) => ({ ...it, _id: makeId('gal') }));
    s.gallery = [...created, ...s.gallery];
    writeState(s);
    return { images: created };
  },
  updateGallery(id, payload) {
    const s = readState();
    s.gallery = s.gallery.map((x) => (x._id === id ? { ...x, ...payload } : x));
    writeState(s);
    return { image: s.gallery.find((x) => x._id === id) };
  },
  deleteGallery(id) {
    const s = readState();
    s.gallery = s.gallery.filter((x) => x._id !== id);
    writeState(s);
    return { success: true };
  },
  bulkDeleteGallery(ids) {
    const s = readState();
    const set = new Set(ids);
    s.gallery = s.gallery.filter((x) => !set.has(x._id));
    writeState(s);
    return { success: true };
  },
  reorderGallery(orderedIds) {
    const s = readState();
    const map = new Map(s.gallery.map((x) => [x._id, x]));
    s.gallery = orderedIds
      .map((id, idx) => (map.has(id) ? { ...map.get(id), displayOrder: idx } : null))
      .filter(Boolean);
    writeState(s);
    return { images: s.gallery };
  },

  // Testimonials CRUD
  listTestimonials() {
    return { testimonials: [...readState().testimonials].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)) };
  },
  createTestimonial(payload) {
    const s = readState();
    const item = { ...payload, _id: makeId('tes'), displayOrder: s.testimonials.length };
    s.testimonials.push(item);
    writeState(s);
    return { testimonial: item };
  },
  updateTestimonial(id, payload) {
    const s = readState();
    s.testimonials = s.testimonials.map((x) => (x._id === id ? { ...x, ...payload } : x));
    writeState(s);
    return { testimonial: s.testimonials.find((x) => x._id === id) };
  },
  deleteTestimonial(id) {
    const s = readState();
    s.testimonials = s.testimonials.filter((x) => x._id !== id);
    writeState(s);
    return { success: true };
  },

  // Enquiries CRUD
  listEnquiries(params = {}) {
    let list = [...readState().enquiries];
    if (params.status && params.status !== 'All') {
      list = list.filter((e) => e.status === params.status);
    }
    if (params.eventType && params.eventType !== 'All') {
      list = list.filter((e) => e.eventType === params.eventType);
    }
    if (params.search) {
      const q = params.search.toLowerCase();
      list = list.filter(
        (e) =>
          (e.customerName || '').toLowerCase().includes(q) ||
          (e.eventType || '').toLowerCase().includes(q) ||
          (e.eventLocation || '').toLowerCase().includes(q) ||
          (e.mobileNumber || '').toLowerCase().includes(q)
      );
    }
    return { enquiries: list };
  },
  updateEnquiry(id, payload) {
    const s = readState();
    s.enquiries = s.enquiries.map((x) => (x._id === id ? { ...x, ...payload } : x));
    writeState(s);
    return { enquiry: s.enquiries.find((x) => x._id === id) };
  },
  deleteEnquiry(id) {
    const s = readState();
    s.enquiries = s.enquiries.filter((x) => x._id !== id);
    writeState(s);
    return { success: true };
  },
  exportEnquiriesCsv(params = {}) {
    const { enquiries } = this.listEnquiries(params);
    const headers = ['Name', 'Mobile', 'Email', 'Event Type', 'Event Date', 'Location', 'Budget', 'Status', 'Requirements'];
    const esc = (v) => `"${String(v || '').replace(/"/g, '""')}"`;
    const rows = enquiries.map((e) =>
      [e.customerName, e.mobileNumber, e.email, e.eventType, e.eventDate, e.eventLocation, e.budget, e.status, e.requirements]
        .map(esc)
        .join(',')
    );
    return [headers.join(','), ...rows].join('\n');
  },

  // FAQs CRUD
  listFAQs() {
    return { faqs: [...readState().faqs].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)) };
  },
  createFAQ(payload) {
    const s = readState();
    const item = { ...payload, _id: makeId('faq'), displayOrder: s.faqs.length };
    s.faqs.push(item);
    writeState(s);
    return { faq: item };
  },
  updateFAQ(id, payload) {
    const s = readState();
    s.faqs = s.faqs.map((x) => (x._id === id ? { ...x, ...payload } : x));
    writeState(s);
    return { faq: s.faqs.find((x) => x._id === id) };
  },
  deleteFAQ(id) {
    const s = readState();
    s.faqs = s.faqs.filter((x) => x._id !== id);
    writeState(s);
    return { success: true };
  },
  reorderFAQs(orderedIds) {
    const s = readState();
    const map = new Map(s.faqs.map((x) => [x._id, x]));
    s.faqs = orderedIds
      .map((id, idx) => (map.has(id) ? { ...map.get(id), displayOrder: idx } : null))
      .filter(Boolean);
    writeState(s);
    return { faqs: s.faqs };
  },

  // Navigation CRUD
  listNavigation() {
    return { items: [...readState().navigation].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)) };
  },
  createNavigation(payload) {
    const s = readState();
    const item = { ...payload, _id: makeId('nav'), displayOrder: s.navigation.length };
    s.navigation.push(item);
    writeState(s);
    return { item };
  },
  updateNavigation(id, payload) {
    const s = readState();
    s.navigation = s.navigation.map((x) => (x._id === id ? { ...x, ...payload } : x));
    writeState(s);
    return { item: s.navigation.find((x) => x._id === id) };
  },
  deleteNavigation(id) {
    const s = readState();
    s.navigation = s.navigation.filter((x) => x._id !== id);
    writeState(s);
    return { success: true };
  },
  reorderNavigation(orderedIds) {
    const s = readState();
    const map = new Map(s.navigation.map((x) => [x._id, x]));
    s.navigation = orderedIds
      .map((id, idx) => (map.has(id) ? { ...map.get(id), displayOrder: idx } : null))
      .filter(Boolean);
    writeState(s);
    return { items: s.navigation };
  },

  // SEO CRUD
  listSEO() {
    return { seoList: Object.values(readState().seo) };
  },
  upsertSEO(pageKey, payload) {
    const s = readState();
    s.seo[pageKey] = { ...(s.seo[pageKey] || { pageKey }), ...payload };
    writeState(s);
    return { seo: s.seo[pageKey] };
  },
};

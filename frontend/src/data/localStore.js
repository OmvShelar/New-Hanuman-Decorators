const STORAGE_KEY = 'nhd_studio_cms_v2';
const SESSION_KEY = 'nhd_studio_admin_session_v2';

export const EVENT_CATEGORIES = [
  'Weddings',
  'Engagements',
  'Birthdays',
  'Baby Showers',
  'Corporate Parties',
  'VIP Events',
  'Haldi & Mehendi',
  'Festival Decor',
];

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
      tagline: 'Bespoke Wedding, Milestone & VIP Event Architecture',
      shortDescription:
        'Crafting royal wedding mandaps, luxury reception stages, milestone birthdays, baby showers, corporate galas, and VIP celebration environments in Kolhapur & across Maharashtra.',
      phone: '+91 98230 00000',
      whatsappNumber: '919823000000',
      email: 'hello@newhanumandecorators.com',
      address: 'Kolhapur Design Studio, Kolhapur, Maharashtra',
      city: 'Kolhapur, Maharashtra',
      googleMapsLink: 'https://maps.google.com/?q=Kolhapur,Maharashtra',
      googleMapsEmbedUrl: '',
      instagramUrl: 'https://www.instagram.com/new_hanuman_decorators/',
      facebookUrl: 'https://facebook.com',
      businessHours: 'Monday – Sunday: 10:00 AM – 8:30 PM',
      copyrightText: 'New Hanuman Decorators, Kolhapur. All Rights Reserved.',
      defaultOgImage: '/uploads/real/real-crimson-arch-chandelier-stage.jpg',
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
        metaTitle: 'New Hanuman Decorators | Bespoke Weddings, Engagements, Birthdays & VIP Events',
        metaDescription:
          'Kolhapur luxury event studio crafting weddings, engagements, birthdays, baby showers, corporate parties, and VIP celebration architecture.',
        metaKeywords:
          'New Hanuman Decorators, Kolhapur wedding decorators, birthdays, engagements, baby showers, corporate parties, VIP events',
        ogTitle: 'New Hanuman Decorators — Where Celebrations Become Extraordinary',
        ogImage: '/uploads/real/real-crimson-arch-chandelier-stage.jpg',
      },
      about: {
        pageKey: 'about',
        pageLabel: 'About Us',
        metaTitle: 'About Us | New Hanuman Decorators',
        metaDescription:
          'Discover the craftsmanship, design ethos and artisans behind New Hanuman Decorators, Kolhapur.',
        ogImage: '/uploads/real/real-palace-jali-ivory-stage.jpg',
      },
      services: {
        pageKey: 'services',
        pageLabel: 'Services',
        metaTitle: 'Decoration Services | New Hanuman Decorators',
        metaDescription:
          'Explore bespoke decoration services for weddings, engagements, birthdays, baby showers, corporate parties, and VIP events.',
        ogImage: '/uploads/real/real-crystal-drape-aisle.jpg',
      },
      projects: {
        pageKey: 'projects',
        pageLabel: 'Our Work / Portfolio',
        metaTitle: 'Portfolio & Celebrations | New Hanuman Decorators',
        metaDescription:
          'Browse curated weddings, engagements, birthdays, baby showers, corporate galas and VIP setups.',
        ogImage: '/uploads/real/real-crimson-arch-chandelier-stage.jpg',
      },
      gallery: {
        pageKey: 'gallery',
        pageLabel: 'Gallery',
        metaTitle: 'Celebration Gallery | New Hanuman Decorators',
        metaDescription:
          'Visual archive of luxury stages, floral corridors, mandaps, and celebration spaces.',
        ogImage: '/uploads/real/real-night-chandelier-corridor.jpg',
      },
      contact: {
        pageKey: 'contact',
        pageLabel: 'Contact Us',
        metaTitle: 'Contact & Consultation | New Hanuman Decorators',
        metaDescription:
          'Book a private decoration consultation for weddings, birthdays, baby showers, corporate events or VIP soirées.',
        ogImage: '/uploads/real/real-red-rose-gold-arch-stage.jpg',
      },
      faq: {
        pageKey: 'faq',
        pageLabel: 'FAQ',
        metaTitle: 'Frequently Asked Questions | New Hanuman Decorators',
        metaDescription:
          'Answers to common questions about booking timelines, customization and event decoration services.',
        ogImage: '/uploads/real/real-palace-jali-ivory-stage.jpg',
      },
      privacy: {
        pageKey: 'privacy',
        pageLabel: 'Privacy Policy',
        metaTitle: 'Privacy Policy | New Hanuman Decorators',
        metaDescription: 'Privacy practices for New Hanuman Decorators.',
      },
      terms: {
        pageKey: 'terms',
        pageLabel: 'Terms & Conditions',
        metaTitle: 'Terms & Conditions | New Hanuman Decorators',
        metaDescription: 'Terms of service and booking guidelines for New Hanuman Decorators.',
      },
    },

    homepage: {
      heroEyebrow: 'NEW HANUMAN DECORATORS  •  KOLHAPUR  •  न्यू हनुमान डेकोरेटर्स',
      heroHeadline: 'Where Celebrations Become Extraordinary.',
      heroSubheadline:
        'From royal weddings and intimate engagements to milestone birthdays, baby showers, corporate galas, and VIP soirées — we architect unforgettable spaces.',
      heroPrimaryCtaText: 'Explore Our Work',
      heroPrimaryCtaLink: '/projects',
      heroSecondaryCtaText: 'Plan Your Event',
      heroSecondaryCtaLink: '#enquiry',
      heroSlides: [
        {
          _id: 'hs_1',
          url: '/uploads/real/real-crimson-arch-chandelier-stage.jpg',
          mediaType: 'image',
          caption: 'Crimson Velvet & White Arched Chandelier Stage',
          order: 0,
        },
        {
          _id: 'hs_2',
          url: '/uploads/real/real-palace-jali-ivory-stage.jpg',
          mediaType: 'image',
          caption: 'Royal Carved Jali & Ivory Floral Palace Stage',
          order: 1,
        },
        {
          _id: 'hs_3',
          url: '/uploads/real/real-night-chandelier-corridor.jpg',
          mediaType: 'image',
          caption: 'Twilight Crystal Chandelier & Ivory Drape Corridor',
          order: 2,
        },
        {
          _id: 'hs_4',
          url: '/uploads/real/real-red-rose-gold-arch-stage.jpg',
          mediaType: 'image',
          caption: 'Illuminated Gold Arch & Crimson Rose Stage',
          order: 3,
        },
        {
          _id: 'hs_5',
          url: '/uploads/real/real-ivory-arch-lawn-stage.jpg',
          mediaType: 'image',
          caption: 'Ivory Botanical Arch Lawn Reception Stage',
          order: 4,
        },
        {
          _id: 'hs_6',
          url: '/uploads/real/real-sparkler-couple-reception-stage.jpg',
          mediaType: 'image',
          caption: 'Grand Sparkler Couple Reception & Chandelier Backdrop',
          order: 5,
        },
      ],

      introEyebrow: 'THE ATELIER',
      introHeading: 'Creating Experiences Beyond Imagination.',
      introParagraph1:
        'At New Hanuman Decorators, every occasion begins as an architectural canvas. Whether we are sculpting a heritage wedding mandap, a dreamy baby shower lounge, an illuminated engagement stage, or a high-profile corporate gala, our studio composes spaces that radiate warmth and distinction.',
      introParagraph2:
        'With bespoke floral craftsmanship, architectural proportions, crystal chandelier walkways, and disciplined on-site execution across Kolhapur and Maharashtra, we transform venues into lasting memories.',
      introImageUrl: '/uploads/real/real-night-chandelier-corridor.jpg',
      introCtaText: 'Discover Our Studio',
      introCtaLink: '/about',

      servicesEyebrow: 'CURATED EXPERTISE',
      servicesHeading: 'Signature Decoration Services',
      servicesSubtitle:
        'Tailored styling across Weddings, Engagements, Birthdays, Baby Showers, Corporate Parties, and VIP Events.',

      projectsEyebrow: 'PORTFOLIO ARCHIVE',
      projectsHeading: 'Featured Celebrations',
      projectsSubtitle:
        'Explore our real-world architectural stages, floral corridors, milestone parties and hospitality lawns.',

      whyChooseEyebrow: 'THE NHD STANDARD',
      whyChooseHeading: 'Why Families & Hosts Trust Us',
      whyChooseSubtitle:
        'Every element is thoughtfully designed, engineered and styled with enduring elegance.',
      whyChooseItems: [
        {
          _id: 'wc_1',
          title: 'Bespoke Concepts',
          description:
            'Custom mood boards, architectural proportions and tailored colour stories for every celebration.',
          icon: 'Compass',
        },
        {
          _id: 'wc_2',
          title: 'Editorial Execution',
          description:
            'Crisp drapery pleats, precision stage framing and lush floral finishing at studio standards.',
          icon: 'Crown',
        },
        {
          _id: 'wc_3',
          title: 'Attention to Detail',
          description:
            'From crystal aisle chandeliers to welcome urlis and monogrammed crests, no corner is overlooked.',
          icon: 'Sparkles',
        },
        {
          _id: 'wc_4',
          title: 'Seasoned Crew',
          description:
            'Dedicated floral artists, truss riggers and lighting specialists working on disciplined schedules.',
          icon: 'Users',
        },
        {
          _id: 'wc_5',
          title: 'Premium Botanicals',
          description:
            'Hand-selected fresh roses, mogra, orchids, rich velvets and solid structural architecture.',
          icon: 'Gem',
        },
        {
          _id: 'wc_6',
          title: 'Turnkey Management',
          description:
            'Seamless coordination with venues, sound, cold sparklers and hospitality teams before guests arrive.',
          icon: 'ShieldCheck',
        },
        {
          _id: 'wc_7',
          title: 'All-Occasion Versatility',
          description:
            'Equally fluent in traditional mandaps, pastel baby showers, birthday themes and VIP corporate stages.',
          icon: 'Palette',
        },
        {
          _id: 'wc_8',
          title: 'Photogenic Lighting',
          description:
            'Warm architectural uplighting and halo arches engineered to glow effortlessly in portraits.',
          icon: 'HeartHandshake',
        },
      ],

      statsEyebrow: 'CRAFT & MILESTONES',
      statsHeading: 'Milestones in Celebration Design',
      stats: [
        { _id: 'st_1', label: 'Celebrations Styled', value: 250, suffix: '+', isPlaceholder: false },
        { _id: 'st_2', label: 'Happy Families & Hosts', value: 180, suffix: '+', isPlaceholder: false },
        { _id: 'st_3', label: 'Years of Craftsmanship', value: 15, suffix: '+', isPlaceholder: false },
        { _id: 'st_4', label: 'Custom Themes Delivered', value: 45, suffix: '+', isPlaceholder: false },
      ],

      processEyebrow: 'OUR PROCESS',
      processHeading: 'The Signature Experience',
      processSubtitle:
        'From your initial vision to the moment your guests step beneath the chandelier canopy, every stage unfolds seamlessly.',
      processSteps: [
        {
          _id: 'ps_1',
          stepNumber: '01',
          title: 'Share Your Vision',
          description:
            'Tell us your event category, dates, venue and aesthetic inspirations — from royal weddings to intimate birthdays.',
        },
        {
          _id: 'ps_2',
          stepNumber: '02',
          title: 'Venue Walkthrough',
          description:
            'We assess lawn dimensions, stage sightlines, lighting conditions and guest hospitality flow.',
        },
        {
          _id: 'ps_3',
          stepNumber: '03',
          title: 'Concept & Palette Curation',
          description:
            'Our studio crafts tailored layouts, floral combinations, arch elevations and lighting concepts.',
        },
        {
          _id: 'ps_4',
          stepNumber: '04',
          title: 'Precision Production',
          description:
            'Our artisans build, drape, rig trusses, illuminate chandeliers and style every botanical accent.',
        },
        {
          _id: 'ps_5',
          stepNumber: '05',
          title: 'Your Celebration Begins',
          description:
            'Welcome your guests into a captivating space ready for blessings, applause and timeless portraits.',
        },
      ],

      testimonialsEyebrow: 'CLIENT REFLECTIONS',
      testimonialsHeading: 'Words of Appreciation',
      testimonialsSubtitle:
        'Stories shared by wedding families, milestone hosts and corporate organisers across Kolhapur.',

      enquiryEyebrow: 'PRIVATE CONSULTATION',
      enquiryHeading: "Let's Create Something Unforgettable.",
      enquirySubtitle:
        'Share your celebration date, venue and category. Our studio will craft a personalised decoration proposal.',

      instagramEyebrow: 'SOCIAL JOURNAL',
      instagramHeading: 'Follow Our Creative Journey.',
      instagramSubtitle:
        'Recent stages, chandelier corridors, special entries and bespoke celebrations from @new_hanuman_decorators.',
      instagramHandle: '@new_hanuman_decorators',
      instagramImages: [
        { _id: 'ig_1', url: '/uploads/real/real-night-chandelier-corridor.jpg', caption: 'Twilight Chandelier Walkway' },
        { _id: 'ig_2', url: '/uploads/real/real-crimson-arch-chandelier-stage.jpg', caption: 'Crimson Velvet Arch Stage' },
        { _id: 'ig_3', url: '/uploads/real/real-palace-jali-ivory-stage.jpg', caption: 'Carved Jali Palace Stage' },
        { _id: 'ig_4', url: '/uploads/real/real-red-rose-gold-arch-stage.jpg', caption: 'Gold LED & Red Rose Arch' },
        { _id: 'ig_5', url: '/uploads/real/real-crystal-drape-aisle.jpg', caption: 'Crystal Drape Corridor' },
        { _id: 'ig_6', url: '/uploads/real/real-sparkler-couple-reception-stage.jpg', caption: 'Sparkler Couple Entry Stage' },
        { _id: 'ig_7', url: '/uploads/real/real-floral-mandap-portrait.jpg', caption: 'Banana Leaf Floral Mandap' },
        { _id: 'ig_8', url: '/uploads/real/real-ganpati-altar.jpg', caption: 'Heritage Ganpati Altar' },
      ],

      sections: [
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

    about: {
      heroEyebrow: 'OUR HERITAGE & VISION',
      heroTitle: 'Architecture of Joyful Celebrations',
      heroSubtitle:
        'Rooted in Kolhapur, New Hanuman Decorators crafts bespoke weddings, engagements, birthdays, baby showers, corporate galas and VIP celebration environments.',
      heroImageUrl: '/uploads/real/real-palace-jali-ivory-stage.jpg',
      storyHeading: 'Crafted with Devotion & Design Discipline',
      storyImageUrl: '/uploads/real/real-night-chandelier-corridor.jpg',
      storyContent:
        'Founded in Kolhapur, New Hanuman Decorators blends traditional Indian ceremonial aesthetics with contemporary luxury staging. Over the years, our atelier has grown from crafting classic family mandaps into designing large-scale architectural reception stages, luminous crystal chandelier walkways, bespoke birthday backdrops, pastel baby shower lounges, and polished corporate gala environments.\n\nEvery fabric fold, floral garland, brass urli and warm spotlight is executed in-house by our dedicated production artisans—ensuring punctual readiness and photographs that feel timeless.',
      missionHeading: 'Our Mission',
      missionText:
        'To transform every venue into an unforgettable sensory experience through original concepts, fresh botanical artistry, and calm, reliable execution.',
      visionHeading: 'Our Vision',
      visionText:
        'To be Maharashtra’s most trusted creative house for royal weddings, milestone celebrations, corporate gatherings, and VIP experiences.',
      expertiseHeading: 'Core Pillars of Expertise',
      expertiseItems: [
        {
          _id: 'ex_1',
          title: 'Architectural Mandap & Stage Design',
          description:
            'Carved jali frames, arched LED structures and grand floral stages engineered for indoor halls and open lawns.',
        },
        {
          _id: 'ex_2',
          title: 'Botanical & Floral Artistry',
          description:
            'Lush arrangements uniting fragrant Indian mogra, marigolds and tuberoses with roses, hydrangeas and foliage.',
        },
        {
          _id: 'ex_3',
          title: 'Chandelier Corridors & Special Entries',
          description:
            'Crystal chandelier drape tunnels, cold-sparkler pathways and dramatic couple or VIP entry staging.',
        },
        {
          _id: 'ex_4',
          title: 'Turnkey Milestone & Corporate Styling',
          description:
            'Cohesive styling spanning birthdays, baby showers, shop openings, executive summits and VVIP hospitality lounges.',
        },
      ],
      teamHeading: 'Studio Leadership & Artisans',
      teamSubtitle: 'Creative directors, floral stylists and technical riggers working as one studio.',
      teamMembers: [
        {
          _id: 'tm_1',
          name: 'Creative Direction & Concept Studio',
          role: 'Spatial Architecture & Themes',
          bio: 'Designing stage proportions, custom monogram crests and bespoke colour palettes for every occasion.',
          imageUrl: '/uploads/real/real-crimson-arch-chandelier-stage.jpg',
        },
        {
          _id: 'tm_2',
          name: 'Floral & Drapery Atelier',
          role: 'Botanical & Textile Artisans',
          bio: 'Hand-crafting lush rose arches, mogra torans, crystal drape tunnels and pastel lounge styling.',
          imageUrl: '/uploads/real/real-crystal-drape-aisle.jpg',
        },
        {
          _id: 'tm_3',
          name: 'Lighting, Truss & Production',
          role: 'Engineering & Execution Crew',
          bio: 'Delivering safe structural rigging, warm LED halo lighting, cold sparklers and timely venue handover.',
          imageUrl: '/uploads/real/real-sunset-lawn-seating.jpg',
        },
      ],
    },

    services: [
      {
        _id: 'srv_1',
        title: 'Royal Wedding Mandap & Stage Architecture',
        slug: 'royal-wedding-mandap-stage-architecture',
        category: 'Weddings',
        shortDescription:
          'Handcrafted wedding mandaps, carved jali palaces, banana-leaf traditions and complete ceremony venue styling.',
        detailedDescription:
          'From heritage carved wooden and ivory jali mandaps to sunlit outdoor lawn canopies with red-carpet aisles, our wedding decoration suite honours family rituals while delivering grand architectural framing.',
        coverImageUrl: '/uploads/real/real-palace-jali-ivory-stage.jpg',
        galleryImages: [
          { url: '/uploads/real/real-floral-mandap-portrait.jpg', caption: 'Banana Leaf & Pink Floral Mandap' },
          { url: '/uploads/real/real-sunset-lawn-seating.jpg', caption: 'Wedding Lawn Seating & Truss' },
        ],
        features: [
          'Custom-proportioned carved mandap or jali palace stage',
          'Fresh floral garlands, brass urlis & banana-leaf accents',
          'Coordinated guest seating, VIP sofas & red-carpet aisle',
          'Chandelier welcome corridor & ambient lighting design',
        ],
        isPublished: true,
        isFeatured: true,
        displayOrder: 0,
      },
      {
        _id: 'srv_2',
        title: 'Luxury Reception Stage & Chandelier Corridors',
        slug: 'luxury-reception-stage-chandelier-corridors',
        category: 'Weddings',
        shortDescription:
          'Crimson velvet arches, crystal chandeliers, botanical wall panels and dramatic evening stage illumination.',
        detailedDescription:
          'Designed for unforgettable evening portraits, our reception stages combine arched structural backdrops, lush floral borders, velvet couple seating and crystal chandelier entrance tunnels.',
        coverImageUrl: '/uploads/real/real-crimson-arch-chandelier-stage.jpg',
        galleryImages: [
          { url: '/uploads/real/real-ivory-arch-lawn-stage.jpg', caption: 'Ivory Arch Lawn Reception' },
          { url: '/uploads/real/real-white-monogram-arch-stage.jpg', caption: 'Pure White Monogram Stage' },
        ],
        features: [
          'Multi-arch structural backdrop with velvet or ivory finishes',
          'Crystal chandelier walkway & warm architectural spotlights',
          'Custom couple monogram crest & designer loveseat',
          'Cold-sparkler & floral special entry coordination',
        ],
        isPublished: true,
        isFeatured: true,
        displayOrder: 1,
      },
      {
        _id: 'srv_3',
        title: 'Engagement Ring Ceremony & Couple Lounge',
        slug: 'engagement-ring-ceremony-couple-lounge',
        category: 'Engagements',
        shortDescription:
          'Illuminated golden LED halo arches, crimson rose garlands, custom monograms and intimate ring-ceremony stages.',
        detailedDescription:
          'Celebrate your milestone commitment with sculpted floral wreaths, glowing golden LED arches, carved velvet loveseats and custom couple initials designed for both twilight gardens and indoor halls.',
        coverImageUrl: '/uploads/real/real-red-rose-gold-arch-stage.jpg',
        galleryImages: [
          { url: '/uploads/real/real-red-rose-led-night-stage.jpg', caption: 'Twilight Red Rose Halo Stage' },
          { url: '/uploads/real/real-led-arch-reception-stage.jpg', caption: 'Midnight & Gold LED Arch' },
        ],
        features: [
          'Illuminated golden halo arches & custom couple monogram',
          'Fresh rose or pastel botanical floral framing',
          'Royal carved loveseat & ambient warm stage uplighting',
          'Coordinated ring-exchange plinth & photo backdrop',
        ],
        isPublished: true,
        isFeatured: true,
        displayOrder: 2,
      },
      {
        _id: 'srv_4',
        title: 'Bespoke Birthday Party & Milestone Styling',
        slug: 'bespoke-birthday-party-milestone-styling',
        category: 'Birthdays',
        shortDescription:
          'Custom theme backdrops, pastel geometric arches, floral pillars, neon/LED signage and milestone lounge zones.',
        detailedDescription:
          'From first-birthday wonderlands and sweet-sixteen soirées to golden 50th jubilees, we design high-craft birthday stages with layered geometric panels, floral installations, cake pedestals and warm ambient lighting.',
        coverImageUrl: '/uploads/real/real-pastel-geometric-stage.jpg',
        galleryImages: [
          { url: '/uploads/real/real-marble-floral-stage.jpg', caption: 'Modern Geometric Marble Backdrop' },
        ],
        features: [
          'Custom age/name marquee & geometric arch backdrops',
          'Designer cake pedestal, floral cages & lounge seating',
          'Themed colour palette tailored for kids or milestone adults',
          'Photo-booth framing & ambient fairy/spotlight styling',
        ],
        isPublished: true,
        isFeatured: true,
        displayOrder: 3,
      },
      {
        _id: 'srv_5',
        title: 'Baby Shower & Naming Ceremony Decor',
        slug: 'baby-shower-naming-ceremony-decor',
        category: 'Baby Showers',
        shortDescription:
          'Soft pastel floral stages, sculpted lotus backdrops, botanical cradles and serene daytime hospitality setups.',
        detailedDescription:
          'Welcome little miracles with serene pastel ivory, blush and sage palettes—featuring sculpted lotus stages, delicate floral clouds, comfortable seating for the mother-to-be and warm photo corners.',
        coverImageUrl: '/uploads/real/real-lotus-grand-stage.jpg',
        galleryImages: [
          { url: '/uploads/real/real-pastel-geometric-stage.jpg', caption: 'Pastel Floral Arch Lounge' },
        ],
        features: [
          'Sculpted lotus or pastel arch centerpiece backdrop',
          'Plush velvet sofa & floral side tables for gifting',
          'Custom baby shower or naming ceremony welcome easel',
          'Gentle daytime botanical & sheer drape aesthetics',
        ],
        isPublished: true,
        isFeatured: true,
        displayOrder: 4,
      },
      {
        _id: 'srv_6',
        title: 'Corporate Parties, Galas & Brand Launches',
        slug: 'corporate-parties-galas-brand-launches',
        category: 'Corporate Parties',
        shortDescription:
          'Architectural marble & metallic stages, truss lighting rigs, banquet seating and executive gala styling.',
        detailedDescription:
          'Elevate annual corporate dinners, product launches, award ceremonies and shop openings with crisp architectural panels, truss-mounted lighting, clean branding integration and disciplined hospitality layouts.',
        coverImageUrl: '/uploads/real/real-marble-floral-stage.jpg',
        galleryImages: [
          { url: '/uploads/real/real-sunset-lawn-seating.jpg', caption: 'Outdoor Gala Truss & Seating' },
          { url: '/uploads/real/real-banquet-lawn-dining.jpg', caption: 'Banquet Hospitality Lawn' },
        ],
        features: [
          'Modern architectural backdrop with custom brand logo mount',
          'Full aluminum truss lighting, sound & stage skirting',
          'Formal banquet seating, buffet counters & VIP lounge pods',
          'Shop opening floral gates & executive welcome corridors',
        ],
        isPublished: true,
        isFeatured: true,
        displayOrder: 5,
      },
      {
        _id: 'srv_7',
        title: 'VIP Events, Private Soirées & Special Entries',
        slug: 'vip-events-private-soirees-special-entries',
        category: 'VIP Events',
        shortDescription:
          'Exclusive chandelier walkways, cold-sparkler entry avenues, VVIP velvet lounges and private estate transformations.',
        detailedDescription:
          'Curated for high-profile hosts and unforgettable grand entrances, our VIP Events service combines dramatic crystal chandelier tunnels, cold-sparkler choreography, VVIP lounge zones and bespoke architectural staging.',
        coverImageUrl: '/uploads/real/real-night-chandelier-corridor.jpg',
        galleryImages: [
          { url: '/uploads/real/real-sparkler-couple-reception-stage.jpg', caption: 'VIP Sparkler Reception Stage' },
          { url: '/uploads/real/real-crystal-drape-aisle.jpg', caption: 'Chandelier VIP Walkway' },
        ],
        features: [
          'Grand crystal chandelier & flowing drape VIP walkway',
          'Synchronised cold-sparkler & special entry architecture',
          'Exclusive VVIP sofa clusters & dedicated red-carpet aisle',
          'Discreet, white-glove production and site coordination',
        ],
        isPublished: true,
        isFeatured: false,
        displayOrder: 6,
      },
      {
        _id: 'srv_8',
        title: 'Haldi, Mehendi & Garden Sangeet Lounges',
        slug: 'haldi-mehendi-garden-sangeet-lounges',
        category: 'Haldi & Mehendi',
        shortDescription:
          'Warm timber-slatted stages, fairy-light canopies, rattan lanterns and vibrant sunlit floral setups.',
        detailedDescription:
          'Create relaxed, joyful pre-wedding atmospheres with organic timber columns, warm string-light canopies, mogra garlands, brass urlis and golden garden pavilions.',
        coverImageUrl: '/uploads/real/real-wooden-slatted-garden-stage.jpg',
        galleryImages: [
          { url: '/uploads/real/real-gold-canopy-pavilion.jpg', caption: 'Gold Scalloped Garden Pavilion' },
        ],
        features: [
          'Warm wooden slatted backdrop & rattan lantern clusters',
          'Fairy-light overhead canopy & garden lounge chairs',
          'Fresh marigold, mogra & pampas botanical accents',
        ],
        isPublished: true,
        isFeatured: false,
        displayOrder: 7,
      },
      {
        _id: 'srv_9',
        title: 'Ganpati, Pooja & Festival Mandap Decor',
        slug: 'ganpati-pooja-festival-mandap-decor',
        category: 'Festival Decor',
        shortDescription:
          'Carved heritage jali altars, fresh banana leaves, brass samai lamps and fragrant mogra torans.',
        detailedDescription:
          'Honour auspicious poojas, Ganeshotsav, Navratri and family housewarmings with traditional carved wood backdrops, fresh jasmine garlands, banana-leaf framing and sacred brass accents.',
        coverImageUrl: '/uploads/real/real-ganpati-altar.jpg',
        galleryImages: [
          { url: '/uploads/real/real-mogra-entrance-gate.jpg', caption: 'Mogra Welcome Gate' },
        ],
        features: [
          'Carved jali wooden altar & sacred pedestal styling',
          'Fresh mogra garlands, orchids & banana-leaf framing',
          'Traditional brass samai lamps & ceremonial entrance gate',
        ],
        isPublished: true,
        isFeatured: false,
        displayOrder: 8,
      },
    ],

    projects: [
      {
        _id: 'prj_1',
        title: 'Crimson Velvet & Chandelier Arch Reception',
        slug: 'crimson-velvet-chandelier-arch-reception',
        category: 'Weddings',
        location: 'Kolhapur Grand Pavilion',
        eventDate: 'Winter Season',
        shortDescription: 'Grand crimson-and-ivory multi-arch reception stage lit by suspended crystal chandeliers.',
        description:
          'An architectural 60-foot reception backdrop uniting crisp ivory arches, deep crimson velvet alcoves, three crystal chandeliers and a continuous front floral border of white roses and greenery.',
        coverImageUrl: '/uploads/real/real-crimson-arch-chandelier-stage.jpg',
        images: [
          { url: '/uploads/real/real-crimson-arch-chandelier-stage.jpg', caption: 'Main Crimson & White Arch Stage' },
          { url: '/uploads/real/real-ivory-arch-lawn-stage.jpg', caption: 'Lawn Reception Companion Setup' },
          { url: '/uploads/real/real-chandelier-walkway.jpg', caption: 'Crystal Chandelier Entrance Corridor' },
        ],
        layoutSize: 'wide',
        isPublished: true,
        isFeatured: true,
        displayOrder: 0,
      },
      {
        _id: 'prj_2',
        title: 'Twilight Crystal Chandelier VIP Walkway',
        slug: 'twilight-crystal-chandelier-vip-walkway',
        category: 'VIP Events',
        location: 'Heritage Garden Estate, Kolhapur',
        eventDate: 'Evening Gala',
        shortDescription: 'Luminous chandelier-draped VIP entrance tunnel leading to an open-air soirée stage.',
        description:
          'Engineered for an exclusive evening celebration, this sweeping white-drape corridor features tiered crystal chandeliers, fresh white-rose overhead trusses and warm fairy-light columns.',
        coverImageUrl: '/uploads/real/real-night-chandelier-corridor.jpg',
        images: [
          { url: '/uploads/real/real-night-chandelier-corridor.jpg', caption: 'Illuminated Evening Walkway' },
          { url: '/uploads/real/real-crystal-drape-aisle.jpg', caption: 'Chandelier Canopy Perspective' },
          { url: '/uploads/real/real-sparkler-couple-reception-stage.jpg', caption: 'VIP Sparkler Main Stage' },
        ],
        layoutSize: 'portrait',
        isPublished: true,
        isFeatured: true,
        displayOrder: 1,
      },
      {
        _id: 'prj_3',
        title: 'Golden LED Halo & Crimson Rose Engagement',
        slug: 'golden-led-halo-crimson-rose-engagement',
        category: 'Engagements',
        location: 'Riverside Lawns, Kolhapur',
        eventDate: 'Twilight Ceremony',
        shortDescription: 'Five concentric golden LED arches wrapped in crimson roses with a carved royal loveseat.',
        description:
          'Set at dusk beneath swaying palms, this engagement stage pairs illuminated concentric arches and hanging chandeliers with dense crimson rose garlands and a bespoke couple monogram.',
        coverImageUrl: '/uploads/real/real-red-rose-gold-arch-stage.jpg',
        images: [
          { url: '/uploads/real/real-red-rose-gold-arch-stage.jpg', caption: 'Dusk Illumination View' },
          { url: '/uploads/real/real-red-rose-led-night-stage.jpg', caption: 'Nighttime Velvet & Rose Glow' },
          { url: '/uploads/real/real-led-arch-reception-stage.jpg', caption: 'Midnight Arch Variation' },
        ],
        layoutSize: 'landscape',
        isPublished: true,
        isFeatured: true,
        displayOrder: 2,
      },
      {
        _id: 'prj_4',
        title: 'Pastel Geometric Milestone Birthday Lounge',
        slug: 'pastel-geometric-milestone-birthday-lounge',
        category: 'Birthdays',
        location: 'Royal Ballroom, Kolhapur',
        eventDate: 'Milestone Soirée',
        shortDescription: 'Layered ivory geometric panels with pastel floral columns, golden lanterns and velvet sofa.',
        description:
          'Crafted for an upscale milestone birthday celebration, combining faceted ivory backdrop geometry, blush-and-champagne floral towers, golden birdcage lanterns and warm spotlighting.',
        coverImageUrl: '/uploads/real/real-pastel-geometric-stage.jpg',
        images: [
          { url: '/uploads/real/real-pastel-geometric-stage.jpg', caption: 'Pastel Geometric Stage' },
          { url: '/uploads/real/real-wooden-slatted-garden-stage.jpg', caption: 'Outdoor Lounge Styling' },
        ],
        layoutSize: 'landscape',
        isPublished: true,
        isFeatured: true,
        displayOrder: 3,
      },
      {
        _id: 'prj_5',
        title: 'Sculpted Ivory Lotus Baby Shower Stage',
        slug: 'sculpted-ivory-lotus-baby-shower-stage',
        category: 'Baby Showers',
        location: 'Lotus Courtyard Venue',
        eventDate: 'Morning Celebration',
        shortDescription: 'Multi-petal ivory and gold lotus centerpiece framed by blush florals and carved jali panels.',
        description:
          'A serene and joyful baby shower stage built around a towering hand-finished lotus motif, soft blush rose garlands, carved jali arches and an ivory velvet loveseat.',
        coverImageUrl: '/uploads/real/real-lotus-grand-stage.jpg',
        images: [
          { url: '/uploads/real/real-lotus-grand-stage.jpg', caption: 'Lotus Floral Stage' },
          { url: '/uploads/real/real-white-monogram-arch-stage.jpg', caption: 'Ivory Arch Lounge' },
        ],
        layoutSize: 'landscape',
        isPublished: true,
        isFeatured: true,
        displayOrder: 4,
      },
      {
        _id: 'prj_6',
        title: 'Marble Panel & Truss Gala Corporate Night',
        slug: 'marble-panel-truss-gala-corporate-night',
        category: 'Corporate Parties',
        location: 'Grand Convention Lawns, Kolhapur',
        eventDate: 'Annual Gala',
        shortDescription: 'Angled marble-vein corporate stage paired with full lawn truss lighting and banquet seating.',
        description:
          'Designed for a 400-guest corporate annual celebration and VIP dinner, uniting angled marble-finish stage wings, crisp white rose clusters, heavy truss lighting and draped banquet tables.',
        coverImageUrl: '/uploads/real/real-marble-floral-stage.jpg',
        images: [
          { url: '/uploads/real/real-marble-floral-stage.jpg', caption: 'Corporate Gala Stage' },
          { url: '/uploads/real/real-sunset-lawn-seating.jpg', caption: 'Truss & Banquet Lawn' },
          { url: '/uploads/real/real-banquet-lawn-dining.jpg', caption: 'Hospitality Dining Setup' },
        ],
        layoutSize: 'wide',
        isPublished: true,
        isFeatured: true,
        displayOrder: 5,
      },
      {
        _id: 'prj_7',
        title: 'Royal Carved Jali Palace Wedding Stage',
        slug: 'royal-carved-jali-palace-wedding-stage',
        category: 'Weddings',
        location: 'Palace Grounds, Kolhapur',
        eventDate: 'Royal Wedding',
        shortDescription: 'Intricately carved ivory palace jali arches with mogra florals and warm golden uplighting.',
        description:
          'A regal indoor palace facade featuring carved jharokha arches, pleated champagne canopies, silver side consoles and fragrant floral urns.',
        coverImageUrl: '/uploads/real/real-palace-jali-ivory-stage.jpg',
        images: [
          { url: '/uploads/real/real-palace-jali-ivory-stage.jpg', caption: 'Carved Jali Palace Stage' },
          { url: '/uploads/real/real-floral-mandap-portrait.jpg', caption: 'Traditional Wedding Mandap' },
          { url: '/uploads/real/real-mogra-entrance-gate.jpg', caption: 'Mogra Welcome Gate' },
        ],
        layoutSize: 'landscape',
        isPublished: true,
        isFeatured: false,
        displayOrder: 6,
      },
      {
        _id: 'prj_8',
        title: 'Heritage Ganpati & Pooja Temple Altar',
        slug: 'heritage-ganpati-pooja-temple-altar',
        category: 'Festival Decor',
        location: 'Garden Courtyard, Kolhapur',
        eventDate: 'Auspicious Ritual',
        shortDescription: 'Carved wooden jali backdrop with fresh banana leaves, mogra torans and brass samais.',
        description:
          'An authentic ceremonial altar styled for auspicious wedding morning poojas and Ganpati installations with natural banana trees, jasmine garlands and brass lamps.',
        coverImageUrl: '/uploads/real/real-ganpati-altar.jpg',
        images: [
          { url: '/uploads/real/real-ganpati-altar.jpg', caption: 'Ganpati Pooja Altar' },
          { url: '/uploads/real/real-gold-canopy-pavilion.jpg', caption: 'Gold Canopy Seating' },
        ],
        layoutSize: 'portrait',
        isPublished: true,
        isFeatured: false,
        displayOrder: 7,
      },
    ],

    gallery: [
      { _id: 'gal_1', title: 'Twilight Crystal Chandelier Corridor', description: 'White drape tunnel with crystal chandeliers and floral trusses.', category: 'VIP Events', imageUrl: '/uploads/real/real-night-chandelier-corridor.jpg', aspectRatio: 'portrait', isPublished: true, displayOrder: 0 },
      { _id: 'gal_2', title: 'Crimson Velvet & White Arched Stage', description: 'Grand reception stage with crimson alcoves and chandeliers.', category: 'Weddings', imageUrl: '/uploads/real/real-crimson-arch-chandelier-stage.jpg', aspectRatio: 'landscape', isPublished: true, displayOrder: 1 },
      { _id: 'gal_3', title: 'Royal Carved Jali Palace Stage', description: 'Intricately carved ivory palace jali arches with warm uplights.', category: 'Weddings', imageUrl: '/uploads/real/real-palace-jali-ivory-stage.jpg', aspectRatio: 'landscape', isPublished: true, displayOrder: 2 },
      { _id: 'gal_4', title: 'Illuminated Gold Arch & Crimson Rose Stage', description: 'Golden LED halo arches wrapped in crimson roses.', category: 'Engagements', imageUrl: '/uploads/real/real-red-rose-gold-arch-stage.jpg', aspectRatio: 'landscape', isPublished: true, displayOrder: 3 },
      { _id: 'gal_5', title: 'Crystal Chandelier & Ivory Drape Aisle', description: 'Lush greenery ceiling with crystal chandeliers over ivory aisle.', category: 'VIP Events', imageUrl: '/uploads/real/real-crystal-drape-aisle.jpg', aspectRatio: 'portrait', isPublished: true, displayOrder: 4 },
      { _id: 'gal_6', title: 'Ivory Botanical Arch Lawn Stage', description: 'Wide architectural white arch stage on manicured lawn.', category: 'Weddings', imageUrl: '/uploads/real/real-ivory-arch-lawn-stage.jpg', aspectRatio: 'landscape', isPublished: true, displayOrder: 5 },
      { _id: 'gal_7', title: 'Grand Sparkler Couple Reception Stage', description: 'Couple reception entry framed with cold sparklers and chandeliers.', category: 'VIP Events', imageUrl: '/uploads/real/real-sparkler-couple-reception-stage.jpg', aspectRatio: 'landscape', isPublished: true, displayOrder: 6 },
      { _id: 'gal_8', title: 'Sculpted Ivory Lotus Stage', description: 'Multi-petal lotus centerpiece with blush & ivory florals.', category: 'Baby Showers', imageUrl: '/uploads/real/real-lotus-grand-stage.jpg', aspectRatio: 'landscape', isPublished: true, displayOrder: 7 },
      { _id: 'gal_9', title: 'Twilight Red Rose & Velvet Royal Sofa Stage', description: 'Evening halo arches with royal carved couple loveseat.', category: 'Engagements', imageUrl: '/uploads/real/real-red-rose-led-night-stage.jpg', aspectRatio: 'landscape', isPublished: true, displayOrder: 8 },
      { _id: 'gal_10', title: 'Pure White Monogram Arched Stage', description: 'Minimalist white arches with chandelier alcoves and floral table.', category: 'Weddings', imageUrl: '/uploads/real/real-white-monogram-arch-stage.jpg', aspectRatio: 'landscape', isPublished: true, displayOrder: 9 },
      { _id: 'gal_11', title: 'Pastel Geometric & Gold-Crest Stage', description: 'Layered geometric backdrop with pastel florals and gold cages.', category: 'Birthdays', imageUrl: '/uploads/real/real-pastel-geometric-stage.jpg', aspectRatio: 'landscape', isPublished: true, displayOrder: 10 },
      { _id: 'gal_12', title: 'Botanical Wooden Slatted Garden Stage', description: 'Warm timber columns, fairy lights and rattan lanterns.', category: 'Haldi & Mehendi', imageUrl: '/uploads/real/real-wooden-slatted-garden-stage.jpg', aspectRatio: 'landscape', isPublished: true, displayOrder: 11 },
      { _id: 'gal_13', title: 'Marble Panel & White Floral Stage', description: 'Angled marble-vein backdrop with asymmetric white rose clusters.', category: 'Corporate Parties', imageUrl: '/uploads/real/real-marble-floral-stage.jpg', aspectRatio: 'landscape', isPublished: true, displayOrder: 12 },
      { _id: 'gal_14', title: 'Red Carpet & Chandelier Drape Walkway', description: 'Sheer white drapes and crystal chandeliers over red carpet.', category: 'Weddings', imageUrl: '/uploads/real/real-chandelier-walkway.jpg', aspectRatio: 'portrait', isPublished: true, displayOrder: 13 },
      { _id: 'gal_15', title: 'Midnight & Gold LED Arch Stage', description: 'Black drape backdrop with glowing gold arches and floral halo.', category: 'Engagements', imageUrl: '/uploads/real/real-led-arch-reception-stage.jpg', aspectRatio: 'landscape', isPublished: true, displayOrder: 14 },
      { _id: 'gal_16', title: 'Traditional Banana Leaf & Rose Mandap', description: 'Fresh banana leaves, brass urlis and hanging pink florals.', category: 'Weddings', imageUrl: '/uploads/real/real-floral-mandap-portrait.jpg', aspectRatio: 'portrait', isPublished: true, displayOrder: 15 },
      { _id: 'gal_17', title: 'Heritage Carved Ganpati Pooja Altar', description: 'Carved wooden jali backdrop with mogra garlands and brass lamps.', category: 'Festival Decor', imageUrl: '/uploads/real/real-ganpati-altar.jpg', aspectRatio: 'portrait', isPublished: true, displayOrder: 16 },
      { _id: 'gal_18', title: 'Traditional Mogra & Rustic Door Gate', description: 'Fragrant jasmine mogra strands over antique wooden doors.', category: 'Weddings', imageUrl: '/uploads/real/real-mogra-entrance-gate.jpg', aspectRatio: 'portrait', isPublished: true, displayOrder: 17 },
      { _id: 'gal_19', title: 'Twilight Lawn Seating & Truss Lighting', description: 'Expansive outdoor lawn seating with red carpet and truss rig.', category: 'Corporate Parties', imageUrl: '/uploads/real/real-sunset-lawn-seating.jpg', aspectRatio: 'landscape', isPublished: true, displayOrder: 18 },
      { _id: 'gal_20', title: 'Gold & White Scalloped Mandap Pavilion', description: 'Sunlit outdoor pavilion with champagne gold pleat valances.', category: 'Haldi & Mehendi', imageUrl: '/uploads/real/real-gold-canopy-pavilion.jpg', aspectRatio: 'landscape', isPublished: true, displayOrder: 19 },
      { _id: 'gal_21', title: 'Grand Ceremony Aisle & Sofa Seating', description: 'Symmetrical white-and-gold seating along patterned carpet aisle.', category: 'VIP Events', imageUrl: '/uploads/real/real-ceremony-aisle-sofas.jpg', aspectRatio: 'landscape', isPublished: true, displayOrder: 20 },
      { _id: 'gal_22', title: 'Banquet Seating & Palm Lawn Hospitality', description: 'Outdoor dining buffet counters and guest seating under palms.', category: 'Corporate Parties', imageUrl: '/uploads/real/real-banquet-lawn-dining.jpg', aspectRatio: 'landscape', isPublished: true, displayOrder: 21 },
      { _id: 'gal_23', title: 'Gold-Draped Guest Pavilion & Stage', description: 'Shaded guest pavilion with gold drapery and sound truss.', category: 'Birthdays', imageUrl: '/uploads/real/real-gold-drape-guest-pavilion.jpg', aspectRatio: 'landscape', isPublished: true, displayOrder: 22 },
    ],

    testimonials: [
      {
        _id: 'tes_1',
        customerName: 'Patil & Kulkarni Family',
        eventType: 'Weddings • Royal Mandap & Reception',
        eventDate: 'Kolhapur',
        rating: 5,
        review:
          'New Hanuman Decorators transformed our entire wedding lawn into a palace. From the banana-leaf morning mandap to the crimson chandelier reception stage, every detail looked straight out of a magazine.',
        customerPhotoUrl: '/uploads/real/real-crimson-arch-chandelier-stage.jpg',
        isPublished: true,
        displayOrder: 0,
      },
      {
        _id: 'tes_2',
        customerName: 'Aarav & Meera Deshmukh',
        eventType: 'Engagements • Twilight Ring Ceremony',
        eventDate: 'Riverside Lawns',
        rating: 5,
        review:
          'The illuminated golden LED arches with red roses were breathtaking at dusk. Their crew arrived early, finished ahead of schedule, and every photograph came out magical.',
        customerPhotoUrl: '/uploads/real/real-red-rose-gold-arch-stage.jpg',
        isPublished: true,
        displayOrder: 1,
      },
      {
        _id: 'tes_3',
        customerName: 'Sneha & Rohit Joshi',
        eventType: 'Baby Showers • Lotus Theme',
        eventDate: 'Kolhapur',
        rating: 5,
        review:
          'We wanted a soft, serene pastel lotus backdrop for our baby shower and naming ceremony. The craftsmanship, fresh flowers and warm hospitality seating exceeded every expectation.',
        customerPhotoUrl: '/uploads/real/real-lotus-grand-stage.jpg',
        isPublished: true,
        displayOrder: 2,
      },
      {
        _id: 'tes_4',
        customerName: 'Sahyadri Enterprises',
        eventType: 'Corporate Parties • Annual Gala',
        eventDate: 'Convention Lawns',
        rating: 5,
        review:
          'Seamless stage architecture, truss lighting and banquet arrangements for 400+ corporate guests. Truly professional execution from concept to pack-up.',
        customerPhotoUrl: '/uploads/real/real-marble-floral-stage.jpg',
        isPublished: true,
        displayOrder: 3,
      },
    ],

    faqs: [
      {
        _id: 'faq_1',
        question: 'What types of events does New Hanuman Decorators style?',
        answer:
          'We design and execute complete decoration for Weddings, Engagements, Birthdays, Baby Showers, Corporate Parties, VIP Events, Haldi & Mehendi ceremonies, Shop Openings, and Traditional Festival Mandaps.',
        category: 'Services & Categories',
        displayOrder: 0,
        isPublished: true,
      },
      {
        _id: 'faq_2',
        question: 'How far in advance should we book for weddings or VIP events?',
        answer:
          'For peak wedding dates and large VIP celebrations, we recommend booking 2 to 6 months ahead so we can lock your dates and inspect the venue. For birthdays, baby showers and corporate dinners, we also accommodate shorter timelines based on availability.',
        category: 'Booking',
        displayOrder: 1,
        isPublished: true,
      },
      {
        _id: 'faq_3',
        question: 'Can we customize colours, stage arches, floral types and lighting?',
        answer:
          'Yes! Every setup is tailored to your venue, guest count and preferred palette—whether you want royal crimson & gold, pure white chandeliers, pastel baby-shower florals, or sleek corporate marble backdrops.',
        category: 'Customization',
        displayOrder: 2,
        isPublished: true,
      },
      {
        _id: 'faq_4',
        question: 'Do you handle special entries, cold sparklers, lighting and seating together?',
        answer:
          'Yes. We provide complete turnkey venue styling including chandelier entrance corridors, cold-sparkler entry avenues, truss spotlights, VIP sofas, dining canopies and sound/stage setups.',
        category: 'Production',
        displayOrder: 3,
        isPublished: true,
      },
      {
        _id: 'faq_5',
        question: 'Do you serve venues outside Kolhapur?',
        answer:
          'Yes. While our design studio is based in Kolhapur, our production team regularly executes weddings, corporate events and private celebrations across Sangli, Satara, Pune, Goa and destination venues.',
        category: 'Locations',
        displayOrder: 4,
        isPublished: true,
      },
    ],

    enquiries: [
      {
        _id: 'enq_1',
        customerName: 'Rutuja & Vikram Sawant',
        mobileNumber: '+91 98234 56120',
        email: 'rutuja.sawant@example.com',
        eventType: 'Weddings',
        eventDate: '2026-12-18',
        eventLocation: 'Kolhapur Heritage Lawns',
        budget: '₹4,50,000 – ₹6,50,000',
        requirements: 'Interested in the Crimson Velvet Arch Stage + Twilight Chandelier Walkway for 500 guests.',
        status: 'New',
        internalNotes: 'Schedule venue walkthrough this week.',
        sourcePage: 'homepage',
        createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
      },
      {
        _id: 'enq_2',
        customerName: 'Karan Malhotra',
        mobileNumber: '+91 97650 11223',
        email: 'karan.m@example.com',
        eventType: 'Corporate Parties',
        eventDate: '2026-12-24',
        eventLocation: 'Kolhapur Convention Centre',
        budget: '₹3,00,000',
        requirements: 'Annual leadership awards night with marble panel stage, truss lighting and VIP dining lounge.',
        status: 'Contacted',
        internalNotes: 'Sent initial stage layout options via WhatsApp.',
        sourcePage: 'services:corporate-parties-galas-brand-launches',
        createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
      },
      {
        _id: 'enq_3',
        customerName: 'Neha Kulkarni',
        mobileNumber: '+91 98901 44556',
        email: 'neha.k@example.com',
        eventType: 'Baby Showers',
        eventDate: '2026-12-12',
        eventLocation: 'Lotus Banquet Hall, Kolhapur',
        budget: '₹1,25,000',
        requirements: 'Pastel lotus stage with velvet seating and custom welcome standee for afternoon baby shower.',
        status: 'Converted',
        internalNotes: 'Advance confirmed. Pastel floral palette finalised.',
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

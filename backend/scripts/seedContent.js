require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');

const SiteSettings = require('../models/SiteSettings');
const NavigationItem = require('../models/NavigationItem');
const HomepageContent = require('../models/HomepageContent');
const AboutContent = require('../models/AboutContent');
const Service = require('../models/Service');
const Project = require('../models/Project');
const GalleryImage = require('../models/GalleryImage');
const FAQ = require('../models/FAQ');
const SEOSettings = require('../models/SEOSettings');

const MEDIA = {
  mandap: '/uploads/real/real-palace-jali-ivory-stage.jpg',
  reception: '/uploads/real/real-crimson-arch-chandelier-stage.jpg',
  haldi: '/uploads/real/real-floral-mandap-portrait.jpg',
  entrance: '/uploads/real/real-crystal-drape-aisle.jpg',
  mehendi: '/uploads/real/real-wooden-slatted-garden-stage.jpg',
  corporate: '/uploads/real/real-ivory-arch-lawn-stage.jpg',
  ganpati: '/uploads/real/real-ganpati-altar.jpg',
  chandelier: '/uploads/real/real-night-chandelier-corridor.jpg',
  engagement: '/uploads/real/real-red-rose-gold-arch-stage.jpg',
};

async function seedContent() {
  // 1. Site Settings
  if ((await SiteSettings.countDocuments()) === 0) {
    await SiteSettings.create({
      businessName: 'New Hanuman Decorators',
      marathiName: 'न्यू हनुमान डेकोरेटर्स',
      tagline: 'Bespoke Wedding & Luxury Event Architecture',
      shortDescription:
        'Crafting royal Indian wedding mandaps, opulent reception stages, and unforgettable floral celebrations with timeless craftsmanship.',
      phone: '+91 98000 00000',
      whatsappNumber: '919800000000',
      email: 'hello@newhanumandecorators.com',
      address: 'Studio Address — Update via Admin Website Settings',
      city: 'Kolhapur, Maharashtra',
      googleMapsLink: 'https://maps.google.com',
      instagramUrl: 'https://www.instagram.com/new_hanuman_decorators/',
      facebookUrl: 'https://facebook.com',
      businessHours: 'Monday – Sunday: 10:00 AM – 8:30 PM',
      copyrightText: 'New Hanuman Decorators. All Rights Reserved.',
      defaultOgImage: MEDIA.mandap,
    });
    console.log('[Seed] SiteSettings created.');
  }

  // 2. Navigation Items
  if ((await NavigationItem.countDocuments()) === 0) {
    await NavigationItem.insertMany([
      { label: 'Home', path: '/', displayOrder: 0, isVisible: true },
      { label: 'About Us', path: '/about', displayOrder: 1, isVisible: true },
      { label: 'Services', path: '/services', displayOrder: 2, isVisible: true },
      { label: 'Our Work', path: '/projects', displayOrder: 3, isVisible: true },
      { label: 'Gallery', path: '/gallery', displayOrder: 4, isVisible: true },
      { label: 'Testimonials', path: '/#testimonials', displayOrder: 5, isVisible: true },
      { label: 'Contact', path: '/contact', displayOrder: 6, isVisible: true },
      { label: 'Get a Quote', path: '/contact#enquiry-form', isCta: true, displayOrder: 7, isVisible: true },
    ]);
    console.log('[Seed] NavigationItems created.');
  }

  // 3. Homepage Content
  if ((await HomepageContent.countDocuments()) === 0) {
    await HomepageContent.create({
      heroSlides: [
        {
          url: MEDIA.mandap,
          mediaType: 'image',
          caption: 'Royal Carved Gold Mandap & Velvet Drapery',
          order: 0,
        },
        {
          url: MEDIA.reception,
          mediaType: 'image',
          caption: 'Grand Champagne & Burgundy Reception Arch',
          order: 1,
        },
        {
          url: MEDIA.chandelier,
          mediaType: 'image',
          caption: 'Twilight Crystal Chandelier Dining Aisle',
          order: 2,
        },
      ],
      introImageUrl: MEDIA.entrance,
      whyChooseItems: [
        {
          title: 'Creative Concepts',
          description:
            'Original mood boards, architectural proportions and custom colour palettes tailored to your venue.',
          icon: 'Compass',
        },
        {
          title: 'Beautiful Execution',
          description:
            'Precision staging, crisp drapery pleats and lush botanical styling finished to editorial standards.',
          icon: 'Crown',
        },
        {
          title: 'Attention to Every Detail',
          description:
            'From entrance brass urlis to floral table runners, every corner reflects deliberate craftsmanship.',
          icon: 'Sparkles',
        },
        {
          title: 'Professional Team',
          description:
            'Seasoned floral artists, structural riggers and lighting technicians working seamlessly on schedule.',
          icon: 'Users',
        },
        {
          title: 'Quality Materials',
          description:
            'Fresh hand-selected blooms, rich velvet & raw silk fabrics and solid architectural framework.',
          icon: 'Gem',
        },
        {
          title: 'Reliable Event Management',
          description:
            'Disciplined site timelines, venue coordination and calm execution before guests arrive.',
          icon: 'ShieldCheck',
        },
        {
          title: 'Customized Decoration',
          description:
            'Bespoke themes crafted around family traditions, heritage rituals or modern minimal aesthetics.',
          icon: 'Palette',
        },
        {
          title: 'Memorable Experiences',
          description:
            'Immersive lighting and fragrant floral atmospheres that stay vivid in photographs and memories.',
          icon: 'HeartHandshake',
        },
      ],
      // Editable placeholder stats — zero invented claims until owner sets verified figures in Admin CMS
      stats: [
        { label: 'Events Completed', value: 0, suffix: '+', isPlaceholder: true },
        { label: 'Happy Families & Clients', value: 0, suffix: '+', isPlaceholder: true },
        { label: 'Years of Craftsmanship', value: 0, suffix: '+', isPlaceholder: true },
        { label: 'Bespoke Themes Crafted', value: 0, suffix: '+', isPlaceholder: true },
      ],
      processSteps: [
        {
          stepNumber: '01',
          title: 'Share Your Vision',
          description:
            'Tell us about your celebration dates, venue, cultural traditions and visual inspirations.',
        },
        {
          stepNumber: '02',
          title: 'Discuss Your Requirements',
          description:
            'We evaluate floor plans, guest flow, lighting conditions and ceremonial rituals together.',
        },
        {
          stepNumber: '03',
          title: 'Creative Planning',
          description:
            'Our designers present tailored concepts, colour palettes, floral selections and spatial layouts.',
        },
        {
          stepNumber: '04',
          title: 'Decoration Execution',
          description:
            'Our production crew builds, drapes, illuminates and dresses your venue with meticulous care.',
        },
        {
          stepNumber: '05',
          title: 'Your Celebration Begins',
          description:
            'Step into an extraordinary space ready for family blessings, laughter and timeless portraits.',
        },
      ],
      instagramImages: [
        { url: MEDIA.mandap, caption: 'Royal Mandap Architecture' },
        { url: MEDIA.haldi, caption: 'Sunlit Marigold & Mogra Haldi' },
        { url: MEDIA.reception, caption: 'Burgundy & Gold Reception Stage' },
        { url: MEDIA.entrance, caption: 'Lantern & Hydrangea Tunnel' },
        { url: MEDIA.mehendi, caption: 'Sage & Champagne Mehendi Cabana' },
        { url: MEDIA.chandelier, caption: 'Crystal Chandelier Evening Aisle' },
      ],
    });
    console.log('[Seed] HomepageContent created.');
  }

  // 4. About Content
  if ((await AboutContent.countDocuments()) === 0) {
    await AboutContent.create({
      heroImageUrl: MEDIA.reception,
      storyImageUrl: MEDIA.mandap,
      expertiseItems: [
        {
          title: 'Architectural Mandap & Stage Design',
          description:
            'Custom-proportioned timber, metal and carved-pillar structures engineered for outdoor lawns and grand ballrooms.',
        },
        {
          title: 'Bespoke Botanical & Floral Artistry',
          description:
            'Lush arrangements combining fragrant Indian mogra, marigolds, tuberoses and imported hydrangeas & roses.',
        },
        {
          title: 'Atmospheric Lighting & Soundscapes',
          description:
            'Warm architectural uplighting, crystal chandeliers, fairy canopies and acoustic event infrastructure.',
        },
        {
          title: 'Turnkey Ceremony & Hospitality Styling',
          description:
            'Cohesive visual identity spanning welcome arches, seating lounges, dining aisles and photo backdrops.',
        },
      ],
      teamMembers: [
        {
          name: 'Studio Design & Direction',
          role: 'Creative Architecture Team',
          bio: 'Conceptualizing spatial themes, floral palettes and custom ceremony environments.',
          imageUrl: MEDIA.engagement,
        },
        {
          name: 'Floral & Drapery Atelier',
          role: 'Botanical & Textile Artisans',
          bio: 'Hand-crafting lush garlands, ceiling installations and luxury fabric treatments.',
          imageUrl: MEDIA.entrance,
        },
        {
          name: 'Production & Site Execution',
          role: 'Engineering & Lighting Crew',
          bio: 'Delivering safe structural rigging, warm illumination and punctual venue readiness.',
          imageUrl: MEDIA.corporate,
        },
      ],
    });
    console.log('[Seed] AboutContent created.');
  }

  // 5. All 14 Services
  if ((await Service.countDocuments()) === 0) {
    const servicesData = [
      {
        title: 'Wedding Decoration',
        category: 'Wedding & Ceremonial',
        shortDescription:
          'Complete venue transformation blending timeless Indian ceremonial grandeur with contemporary luxury styling.',
        detailedDescription:
          'Our signature Wedding Decoration service encompasses every visual touchpoint of your wedding day—from grand arrival portals and floral pathways to the central ceremony mandap, guest seating ambience and dining pavilions.',
        coverImageUrl: MEDIA.mandap,
        galleryImages: [
          { url: MEDIA.mandap, caption: 'Grand Courtyard Mandap' },
          { url: MEDIA.entrance, caption: 'Floral Arrival Arch' },
          { url: MEDIA.chandelier, caption: 'Evening Dining Aisle' },
        ],
        features: [
          'Bespoke theme & colour palette curation',
          'Full venue spatial planning & aisle styling',
          'Fresh floral & luxury fabric installations',
          'Dedicated on-site supervision until ceremony completion',
        ],
        isFeatured: true,
        displayOrder: 0,
      },
      {
        title: 'Traditional Mandap Decoration',
        category: 'Wedding & Ceremonial',
        shortDescription:
          'Carved antique gold pillars, rich silk & velvet drapes, hanging mogra strings and sacred ceremonial seating.',
        detailedDescription:
          'Crafted with deep respect for Vedic and regional traditions, our Traditional Mandap designs combine carved architectural pillars, brass lamps, fresh jasmine garlands and serene proportions so every ritual feels sacred and luminous.',
        coverImageUrl: MEDIA.mandap,
        galleryImages: [{ url: MEDIA.mandap, caption: 'Heritage Mandap Styling' }],
        features: [
          'Carved antique gold & heritage wooden pillars',
          'Fresh mogra, rose & marigold garlands',
          'Coordinated havan kund & bridal seating',
        ],
        isFeatured: true,
        displayOrder: 1,
      },
      {
        title: 'Reception Stage Decoration',
        category: 'Wedding & Ceremonial',
        shortDescription:
          'Showstopping reception backdrops featuring sculpted floral arches, crystal chandeliers and regal couple seating.',
        detailedDescription:
          'Designed to command grand banquet halls and open-air lawns, our Reception Stages frame the couple against layered drapery, dimensional floral crescents, warm spotlights and curated lounge seating.',
        coverImageUrl: MEDIA.reception,
        galleryImages: [
          { url: MEDIA.reception, caption: 'Burgundy & Champagne Reception Stage' },
          { url: MEDIA.engagement, caption: 'Pastel Floral Crescent Backdrop' },
        ],
        features: [
          'Custom stage elevation & velvet carpeting',
          'Layered floral arches & crystal candelabras',
          'Royal sofa & coordinated side tables',
        ],
        isFeatured: true,
        displayOrder: 2,
      },
      {
        title: 'Haldi Decoration',
        category: 'Pre-Wedding',
        shortDescription:
          'Sunlit courtyard setups with cascades of fresh marigolds, brass urlis, mogra curtains and festive canopies.',
        detailedDescription:
          'Vibrant yet refined, our Haldi setups celebrate morning warmth with fresh yellow and orange marigold backdrops, handcrafted floral bells, brass urlis brimming with petals and comfortable ethnic seating.',
        coverImageUrl: MEDIA.haldi,
        galleryImages: [{ url: MEDIA.haldi, caption: 'Courtyard Marigold Haldi' }],
        features: [
          'Fresh marigold & jasmine backdrop curtains',
          'Traditional brass urlis & floral rangoli',
          'Shaded champagne fabric canopies',
        ],
        isFeatured: true,
        displayOrder: 3,
      },
      {
        title: 'Mehendi Decoration',
        category: 'Pre-Wedding',
        shortDescription:
          'Breezy garden cabanas, pastel drapes, floral swings and relaxed bohemian-royal lounge corners.',
        detailedDescription:
          'Tailored for daytime laughter, music and henna artistry, our Mehendi environments weave soft sage and champagne drapes with colourful floral overhead canopies, embroidered cushions and interactive photo nooks.',
        coverImageUrl: MEDIA.mehendi,
        galleryImages: [{ url: MEDIA.mehendi, caption: 'Outdoor Mehendi Cabanas' }],
        features: [
          'Draped garden cabanas & low seating lounges',
          'Floral jhoola / swing focal points',
          'Vibrant tassel & botanical ceiling accents',
        ],
        isFeatured: true,
        displayOrder: 4,
      },
      {
        title: 'Engagement Decoration',
        category: 'Pre-Wedding',
        shortDescription:
          'Romantic pastel floral rings, soft rose velvet seating and warm candlelit accents for ring ceremonies.',
        detailedDescription:
          'Intimate, romantic and camera-ready, our Engagement stages highlight warm champagne tones, soft blush florals and delicate candlelit pathways that elevate your ring exchange moment.',
        coverImageUrl: MEDIA.engagement,
        galleryImages: [{ url: MEDIA.engagement, caption: 'Blush & Ivory Engagement Stage' }],
        features: [
          'Sculpted circular or crescent floral frames',
          'Warm LED & candlelit walkway ambience',
          'Coordinated cake & ring-platter pedestals',
        ],
        isFeatured: true,
        displayOrder: 5,
      },
      {
        title: 'Birthday Party Decoration',
        category: 'Social & Milestones',
        shortDescription:
          'Bespoke milestone birthday lounges, luxury balloon-and-floral installations and themed celebration backdrops.',
        detailedDescription:
          'Whether celebrating a first birthday or a 50th golden jubilee, we design tasteful custom photo backdrops, dessert table styling, neon/metallic monograms and warm family dining setups.',
        coverImageUrl: MEDIA.engagement,
        features: [
          'Custom theme arches & personalised signage',
          'Dessert & cake showcase styling',
          'Table centrepieces & ambient lighting',
        ],
        isFeatured: false,
        displayOrder: 6,
      },
      {
        title: 'Corporate Event Decoration',
        category: 'Corporate & Galas',
        shortDescription:
          'Sleek architectural stages, gala banquet tables and refined brand-aligned environments for conferences and awards.',
        detailedDescription:
          'Clean geometry, precision stage branding, crisp ambient uplighting and refined floral table styling for annual galas, product launches, dealer summits and award evenings.',
        coverImageUrl: MEDIA.corporate,
        galleryImages: [{ url: MEDIA.corporate, caption: 'Executive Gala Ballroom' }],
        features: [
          'Custom architectural stage & podium backdrops',
          'Gala dining table florals & candlelight',
          'Brand-consistent lighting & entrance branding',
        ],
        isFeatured: false,
        displayOrder: 7,
      },
      {
        title: 'Ganpati and Festival Decoration',
        category: 'Cultural & Festivals',
        shortDescription:
          'Devotional architectural arches, traditional brass lamps, eco-conscious florals and festive mandaps.',
        detailedDescription:
          'Crafted with reverence for Ganeshotsav, Navratri, Diwali and cultural pujas—featuring carved temple arches, lush marigold & jasmine garlands, silk drapery and serene diya pathways.',
        coverImageUrl: MEDIA.ganpati,
        galleryImages: [{ url: MEDIA.ganpati, caption: 'Traditional Ganpati Temple Arch' }],
        features: [
          'Ornate carved temple backdrops & silk drapes',
          'Fresh marigold, lotus & mogra garlands',
          'Brass samai, diya pathways & floral rangoli',
        ],
        isFeatured: false,
        displayOrder: 8,
      },
      {
        title: 'Entrance and Welcome Decoration',
        category: 'Architectural Styling',
        shortDescription:
          'Dramatic floral arches, lantern-lit tunnels and welcoming corridors that set an unforgettable first impression.',
        detailedDescription:
          'The guest journey begins at the threshold. We craft towering rose-and-hydrangea archways, suspended Moroccan & brass lanterns, mirrored walkways and warm welcome signage.',
        coverImageUrl: MEDIA.entrance,
        galleryImages: [{ url: MEDIA.entrance, caption: 'Rose & Lantern Entrance Tunnel' }],
        features: [
          'Grand floral arrival tunnels & welcome arches',
          'Suspended lantern & chandelier clusters',
          'Bespoke welcome boards & floral urns',
        ],
        isFeatured: false,
        displayOrder: 9,
      },
      {
        title: 'Lighting Decoration',
        category: 'Lighting & Production',
        shortDescription:
          'Crystal chandeliers, starry fairy-light canopies, architectural façade washes and warm dinner illumination.',
        detailedDescription:
          'Lighting defines atmosphere. From intimate twilight fairy canopies over outdoor banquet tables to dramatic stage spotlights and heritage façade illumination, we sculpt mood with light.',
        coverImageUrl: MEDIA.chandelier,
        galleryImages: [{ url: MEDIA.chandelier, caption: 'Twilight Chandelier Canopy' }],
        features: [
          'Crystal & vintage brass chandelier rigging',
          'Overhead warm fairy-light tunnels',
          'Stage, tree & heritage façade uplighting',
        ],
        isFeatured: false,
        displayOrder: 10,
      },
      {
        title: 'Flower Decoration',
        category: 'Architectural Styling',
        shortDescription:
          'Pure botanical luxury spanning ceiling cascades, floral mandaps, car styling and fragrant table runners.',
        detailedDescription:
          'Using fresh seasonal blooms and exotic foliage, our floral team composes lush overhead gardens, symmetrical stage arrangements, pew markers and long banquet table runners.',
        coverImageUrl: MEDIA.entrance,
        features: [
          'Fresh Indian & exotic floral sourcing',
          'Suspended ceiling floral installations',
          'Banquet table runners & ceremonial garlands',
        ],
        isFeatured: false,
        displayOrder: 11,
      },
      {
        title: 'Sound and Event Setup',
        category: 'Lighting & Production',
        shortDescription:
          'Cleanly integrated acoustic sound systems, stage trusses, power management and sangeet production setup.',
        detailedDescription:
          'Seamless technical production paired with refined aesthetics—concealed speaker arrays, sangeet DJ & live performance staging, trussing and crisp ceremonial audio clarity.',
        coverImageUrl: MEDIA.corporate,
        features: [
          'Ceremonial & sangeet audio engineering',
          'Truss, stage flooring & dance floor setup',
          'Discreet cabling & aesthetic integration',
        ],
        isFeatured: false,
        displayOrder: 12,
      },
      {
        title: 'Custom Theme Decoration',
        category: 'Bespoke Concepts',
        shortDescription:
          'One-of-a-kind conceptual worlds built from scratch—from Royal Rajasthani heritage to modern botanical minimalism.',
        detailedDescription:
          'Have a singular vision in mind? Our designers collaborate closely with you from initial sketches and material swatches to fabricate completely custom props, arches and themed zones.',
        coverImageUrl: MEDIA.mehendi,
        features: [
          'Dedicated mood-board & concept development',
          'Custom prop fabrication & textile sourcing',
          'End-to-end styling tailored exclusively to you',
        ],
        isFeatured: false,
        displayOrder: 13,
      },
    ];

    await Service.insertMany(servicesData);
    console.log('[Seed] 14 Services created.');
  }

  // 6. Portfolio Projects
  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany([
      {
        title: 'Royal Heritage Courtyard Mandap',
        category: 'Royal Mandap',
        location: 'Heritage Palace Courtyard',
        eventDate: 'Winter Celebration',
        shortDescription:
          'Deep burgundy velvet drapery paired with antique gold carved pillars and cascading jasmine.',
        description:
          'A twilight courtyard transformation anchored by a four-pillar carved antique gold mandap draped in deep burgundy velvet and champagne silk, crowned with fresh roses, hydrangeas and hanging jasmine strands.',
        coverImageUrl: MEDIA.mandap,
        images: [
          { url: MEDIA.mandap, caption: 'Dusk Mandap Perspective' },
          { url: MEDIA.chandelier, caption: 'Adjacent Dinner Aisle' },
        ],
        layoutSize: 'wide',
        isFeatured: true,
        displayOrder: 0,
      },
      {
        title: 'Grand Ivory & Lantern Arrival Tunnel',
        category: 'Floral Entrance',
        location: 'Grand Ballroom Foyer',
        eventDate: 'Evening Reception',
        shortDescription:
          'Thousands of ivory roses and soft pink hydrangeas framing antique brass lanterns.',
        description:
          'Guests entered through a vaulted botanical archway densely dressed in ivory garden roses, blush hydrangeas and warm glowing lanterns reflected across polished marble flooring.',
        coverImageUrl: MEDIA.entrance,
        images: [
          { url: MEDIA.entrance, caption: 'Vaulted Rose Archway' },
          { url: MEDIA.reception, caption: 'Main Ballroom Stage' },
        ],
        layoutSize: 'portrait',
        isFeatured: true,
        displayOrder: 1,
      },
      {
        title: 'Champagne & Burgundy Reception Crescent',
        category: 'Wedding Stage',
        location: 'Luxury Hotel Ballroom',
        eventDate: 'Grand Reception',
        shortDescription:
          'Sculpted asymmetrical floral crescent with crystal candelabras and burgundy velvet carpeting.',
        description:
          'An architectural curved floral crescent combining champagne roses, deep maroon accents and cascading crystals behind a bespoke gold reception sofa.',
        coverImageUrl: MEDIA.reception,
        images: [{ url: MEDIA.reception, caption: 'Full Ballroom Stage View' }],
        layoutSize: 'landscape',
        isFeatured: true,
        displayOrder: 2,
      },
      {
        title: 'Sunlit Marigold & Brass Urli Haldi',
        category: 'Haldi & Mehendi',
        location: 'Open-Air Heritage Courtyard',
        eventDate: 'Morning Ritual',
        shortDescription:
          'Golden marigold curtains, champagne canopy drapes and petal-filled brass urlis.',
        description:
          'Designed to celebrate natural morning sunlight, featuring layered marigold and mogra flower curtains, delicate temple bells and antique brass urlis.',
        coverImageUrl: MEDIA.haldi,
        images: [{ url: MEDIA.haldi, caption: 'Courtyard Haldi Pavilion' }],
        layoutSize: 'portrait',
        isFeatured: true,
        displayOrder: 3,
      },
      {
        title: 'Twilight Crystal Chandelier Banquet',
        category: 'Reception Setup',
        location: 'Garden Lawn Avenue',
        eventDate: 'Evening Dinner',
        shortDescription:
          'Canopy of warm fairy lights and crystal chandeliers suspended above ivory rose table runners.',
        description:
          'An enchanting outdoor banquet avenue illuminated by suspended crystal chandeliers and thousands of warm fairy lights arching over long floral-dressed dining tables.',
        coverImageUrl: MEDIA.chandelier,
        images: [{ url: MEDIA.chandelier, caption: 'Illuminated Dining Avenue' }],
        layoutSize: 'portrait',
        isFeatured: true,
        displayOrder: 4,
      },
      {
        title: 'Sage & Champagne Garden Mehendi',
        category: 'Haldi & Mehendi',
        location: 'Botanical Lawn',
        eventDate: 'Afternoon Celebration',
        shortDescription:
          'Draped pastel cabanas, hanging floral bells and vintage brass seating.',
        description:
          'Breezy outdoor cabanas dressed in sage and champagne pleated drapes, crowned with vibrant seasonal blooms and cozy patterned lounge seating.',
        coverImageUrl: MEDIA.mehendi,
        images: [{ url: MEDIA.mehendi, caption: 'Mehendi Lounge Cabanas' }],
        layoutSize: 'landscape',
        isFeatured: true,
        displayOrder: 5,
      },
      {
        title: 'Executive Gold & Ivory Gala Stage',
        category: 'Corporate Event',
        location: 'Five-Star Convention Ballroom',
        eventDate: 'Annual Awards Night',
        shortDescription:
          'Architectural champagne-gold geometric backdrop with crisp ivory floral centrepieces.',
        description:
          'Designed for an executive awards gala, pairing sleek champagne-gold geometric panels and warm uplighting with abundant ivory rose table centrepieces.',
        coverImageUrl: MEDIA.corporate,
        images: [{ url: MEDIA.corporate, caption: 'Awards Stage & Gala Tables' }],
        layoutSize: 'landscape',
        isFeatured: false,
        displayOrder: 6,
      },
      {
        title: 'Sacred Temple Arch Ganpati Mandap',
        category: 'Festival Decor',
        location: 'Cultural Mandap Hall',
        eventDate: 'Ganeshotsav',
        shortDescription:
          'Carved antique gold temple torana with maroon silk drapes and glowing brass diyas.',
        description:
          'A devotional sanctuary crafted with an intricately carved gold temple arch, deep maroon silk curtains, marigold garlands and symmetrical rows of warm oil lamps.',
        coverImageUrl: MEDIA.ganpati,
        images: [{ url: MEDIA.ganpati, caption: 'Devotional Mandap Sanctum' }],
        layoutSize: 'landscape',
        isFeatured: false,
        displayOrder: 7,
      },
    ]);
    console.log('[Seed] 8 Portfolio Projects created.');
  }

  // 7. Gallery Images
  if ((await GalleryImage.countDocuments()) === 0) {
    await GalleryImage.insertMany([
      {
        title: 'Dusk Palace Mandap',
        description: 'Carved gold pillars, burgundy velvet drapes and chandelier glow.',
        category: 'Royal Mandap',
        imageUrl: MEDIA.mandap,
        aspectRatio: 'landscape',
        displayOrder: 0,
      },
      {
        title: 'Ivory Rose Entrance Tunnel',
        description: 'Vaulted floral welcome corridor with warm brass lanterns.',
        category: 'Floral Entrance',
        imageUrl: MEDIA.entrance,
        aspectRatio: 'portrait',
        displayOrder: 1,
      },
      {
        title: 'Burgundy & Gold Reception Stage',
        description: 'Asymmetrical champagne floral arch with crystal candelabras.',
        category: 'Reception Stage',
        imageUrl: MEDIA.reception,
        aspectRatio: 'landscape',
        displayOrder: 2,
      },
      {
        title: 'Courtyard Marigold Haldi',
        description: 'Fresh yellow & orange marigold curtains with brass urlis.',
        category: 'Haldi & Mehendi',
        imageUrl: MEDIA.haldi,
        aspectRatio: 'portrait',
        displayOrder: 3,
      },
      {
        title: 'Crystal Chandelier Dining Aisle',
        description: 'Twilight fairy light canopy over ivory floral banquet tables.',
        category: 'Lighting & Dining',
        imageUrl: MEDIA.chandelier,
        aspectRatio: 'portrait',
        displayOrder: 4,
      },
      {
        title: 'Sage & Champagne Mehendi Cabanas',
        description: 'Golden-hour garden lounge with floral bells and ethnic cushions.',
        category: 'Haldi & Mehendi',
        imageUrl: MEDIA.mehendi,
        aspectRatio: 'landscape',
        displayOrder: 5,
      },
      {
        title: 'Blush & Ivory Engagement Crescent',
        description: 'Romantic rose velvet couple seating framed by candlelit florals.',
        category: 'Engagement',
        imageUrl: MEDIA.engagement,
        aspectRatio: 'landscape',
        displayOrder: 6,
      },
      {
        title: 'Traditional Ganpati Temple Arch',
        description: 'Carved antique gold torana, maroon silk drapes and brass diyas.',
        category: 'Festival Decor',
        imageUrl: MEDIA.ganpati,
        aspectRatio: 'landscape',
        displayOrder: 7,
      },
      {
        title: 'Corporate Gala Geometric Stage',
        description: 'Champagne gold ballroom backdrop with ivory floral table styling.',
        category: 'Corporate Event',
        imageUrl: MEDIA.corporate,
        aspectRatio: 'landscape',
        displayOrder: 8,
      },
    ]);
    console.log('[Seed] GalleryImages created.');
  }

  // 8. FAQs
  if ((await FAQ.countDocuments()) === 0) {
    await FAQ.insertMany([
      {
        question: 'How far in advance should we book New Hanuman Decorators for a wedding?',
        answer:
          'For peak wedding seasons, we recommend reaching out 3 to 6 months in advance so we can reserve your dates, conduct a venue walkthrough and craft custom concepts. For intimate celebrations or corporate events, we also accommodate shorter timelines based on availability.',
        category: 'Booking',
        displayOrder: 0,
      },
      {
        question: 'Can every decoration theme, colour palette and mandap design be customized?',
        answer:
          'Yes. Every wedding and event we style is bespoke. During our consultation, we tailor colour palettes, floral varieties, drapery textures, lighting moods and structural dimensions to suit your venue and family traditions.',
        category: 'Design & Customization',
        displayOrder: 1,
      },
      {
        question: 'Do you handle lighting, floral arrangements, entrance arches and sound setups together?',
        answer:
          'Yes, we provide cohesive end-to-end decoration including mandaps, reception stages, floral corridors, ambient chandelier & fairy-light canopies, lounge seating and coordinated sound & event setups.',
        category: 'Services',
        displayOrder: 2,
      },
      {
        question: 'How do consultations and quotations work?',
        answer:
          'Simply submit the consultation enquiry form or message us on WhatsApp with your event dates, venue and approximate guest scale. We schedule a discussion, review venue requirements and provide a transparent, itemized proposal.',
        category: 'Pricing & Process',
        displayOrder: 3,
      },
      {
        question: 'Do you decorate destination weddings and outstation venues?',
        answer:
          'Yes, our team executes celebrations across Pune, Maharashtra and select destination venues. Logistics and travel schedules are planned cleanly into your event timeline.',
        category: 'Venues & Travel',
        displayOrder: 4,
      },
    ]);
    console.log('[Seed] FAQs created.');
  }

  // 9. SEO Settings
  if ((await SEOSettings.countDocuments()) === 0) {
    await SEOSettings.insertMany([
      {
        pageKey: 'home',
        pageLabel: 'Homepage',
        metaTitle: 'New Hanuman Decorators | Bespoke Wedding & Luxury Event Decoration',
        metaDescription:
          'Transform your wedding, reception, haldi, festival or corporate gala into an extraordinary experience with New Hanuman Decorators.',
        metaKeywords:
          'New Hanuman Decorators, wedding decorators, mandap decoration, reception stage, haldi decor, luxury event styling',
        ogTitle: 'New Hanuman Decorators — Where Celebrations Become Extraordinary',
        ogImage: MEDIA.mandap,
      },
      {
        pageKey: 'about',
        pageLabel: 'About Us',
        metaTitle: 'About Us | New Hanuman Decorators',
        metaDescription:
          'Discover the craftsmanship, design ethos and dedicated artisans behind New Hanuman Decorators.',
        ogImage: MEDIA.reception,
      },
      {
        pageKey: 'services',
        pageLabel: 'Services',
        metaTitle: 'Decoration Services | New Hanuman Decorators',
        metaDescription:
          'Explore bespoke wedding mandaps, reception stages, haldi & mehendi setups, floral arches, lighting and corporate event decor.',
        ogImage: MEDIA.entrance,
      },
      {
        pageKey: 'projects',
        pageLabel: 'Our Work / Portfolio',
        metaTitle: 'Our Work & Portfolio | New Hanuman Decorators',
        metaDescription:
          'Browse curated Indian wedding stages, royal mandaps, floral entrances and bespoke event installations.',
        ogImage: MEDIA.mandap,
      },
      {
        pageKey: 'gallery',
        pageLabel: 'Gallery',
        metaTitle: 'Celebration Gallery | New Hanuman Decorators',
        metaDescription:
          'Visual archive of royal mandaps, reception stages, haldi courtyards and chandelier-lit avenues.',
        ogImage: MEDIA.chandelier,
      },
      {
        pageKey: 'contact',
        pageLabel: 'Contact Us',
        metaTitle: 'Contact & Consultation | New Hanuman Decorators',
        metaDescription:
          'Book a private event decoration consultation with New Hanuman Decorators via enquiry form or WhatsApp.',
        ogImage: MEDIA.engagement,
      },
      {
        pageKey: 'faq',
        pageLabel: 'FAQ',
        metaTitle: 'Frequently Asked Questions | New Hanuman Decorators',
        metaDescription:
          'Answers to common questions about booking, customization, mandap styling and event decoration.',
        ogImage: MEDIA.mandap,
      },
      {
        pageKey: 'privacy',
        pageLabel: 'Privacy Policy',
        metaTitle: 'Privacy Policy | New Hanuman Decorators',
        metaDescription: 'Privacy practices for New Hanuman Decorators.',
      },
      {
        pageKey: 'terms',
        pageLabel: 'Terms & Conditions',
        metaTitle: 'Terms & Conditions | New Hanuman Decorators',
        metaDescription: 'Terms of service and booking guidelines for New Hanuman Decorators.',
      },
    ]);
    console.log('[Seed] SEOSettings created.');
  }

  console.log('[Seed] Content seeding complete (no fake testimonials or invented stats created).');
}

if (require.main === module) {
  connectDB()
    .then(() => seedContent())
    .then(async () => {
      await mongoose.disconnect();
      process.exit(0);
    })
    .catch(async (err) => {
      console.error('[Seed Content] Error:', err);
      await mongoose.disconnect().catch(() => {});
      process.exit(1);
    });
}

module.exports = { ensureInitialContentSeeded: seedContent };


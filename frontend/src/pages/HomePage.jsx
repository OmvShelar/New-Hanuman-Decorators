import { useEffect, useState, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import * as LucideIcons from 'lucide-react';
import {
  ArrowRight,
  MapPin,
  Instagram,
  Star,
  Sparkles,
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
  Quote,
  Expand,
} from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

import { publicApi } from '../services/api';
import { EVENT_CATEGORIES } from '../data/localStore';
import { useSite } from '../context/SiteContext';
import SEOHead from '../components/common/SEOHead';
import SmartImage from '../components/common/SmartImage';
import EnquiryForm from '../components/common/EnquiryForm';
import Lightbox from '../components/common/Lightbox';
import HeroSection from '../components/home/HeroSection';
import SectionHeader from '../components/home/SectionHeader';
import ProcessTimelineSection from '../components/home/ProcessTimelineSection';
import SlantedScrollCarousel from '../components/home/SlantedScrollCarousel';
import SignaturePerspectiveSlider from '../components/home/SignaturePerspectiveSlider';
import {
  RevealBlock,
  RevealImage,
  ParallaxFrame,
  ScaleParallaxImage,
  ScrollTiltCard,
  StaggerRevealGrid,
  AnimatedCounter,
} from '../components/animations/ScrollPrimitives';
import { buildWhatsAppUrl } from '../utils/media';

const CURATED_REAL_PORTRAITS = [
  {
    url: '/uploads/lightings/IMG_20261108_230123.jpg',
    title: 'Grand Warm U-Swag Building Lighting',
    category: 'Lightings',
    description: 'Specialty cascading warm curtain swags lighting up a full commercial facade.',
  },
  {
    url: '/uploads/real/real-crimson-arch-chandelier-stage.jpg',
    title: 'Red & White Arched Wedding Stage',
    category: 'Weddings',
    description: 'Wedding stage with crimson velvet alcoves, chandeliers and fresh floral border.',
  },
  {
    url: '/uploads/lightings/IMG_20250929_232950.jpg',
    title: 'Golden Starlight Street Canopy',
    category: 'Lightings',
    description: 'Full overhead warm fairy-light ceiling canopy spanning across a festive street.',
  },
  {
    url: '/uploads/IMG-20251211-WA0025.jpg',
    title: "Pastel Balloon & Light-Up 'ONE' Stage",
    category: 'Birthdays',
    description: 'Cheerful first birthday balloon arch with glowing letters and teddy cutouts.',
  },
  {
    url: '/uploads/IMG-20260124-WA0037.jpg',
    title: 'Bright Yellow Marigold Haldi Wall',
    category: 'Haldi & Mehendi',
    description: 'Traditional yellow genda phool curtains bordered with fresh green leaves.',
  },
  {
    url: '/uploads/lightings/IMG_20251104_214724.jpg',
    title: 'Purple & Gold Bridge Beam Lighting',
    category: 'Lightings',
    description: 'Wide riverfront bridge and sky-beam light decoration reflecting over water.',
  },
  {
    url: '/uploads/IMG-20260124-WA0020.jpg',
    title: 'Simple White Pleats & Floral Ring Stage',
    category: 'Engagements',
    description: 'Clean white pleated backdrop with a fresh green-and-white floral ring and couple sofa.',
  },
  {
    url: '/uploads/IMG_20260125_090110.jpg',
    title: 'Golden Cradle & Lotus Naming Stage',
    category: 'Baby Showers',
    description: 'Traditional baby cradle set softly in front of pastel lotus printed curtains.',
  },
  {
    url: '/uploads/lightings/IMG_20260503_232730.jpg',
    title: 'Starlight & Paper Lantern Aisle',
    category: 'Lightings',
    description: 'Checkered entrance path glowing under fairy-light strings and hanging globe lanterns.',
  },
  {
    url: '/uploads/real/real-night-chandelier-corridor.jpg',
    title: 'Evening Chandelier Entrance Walkway',
    category: 'VIP Events',
    description: 'Warm white draped entrance path lit softly by hanging crystal chandeliers.',
  },
  {
    url: '/uploads/IMG_20261024_113621.jpg',
    title: 'Gold & White Round-Table Hall Setup',
    category: 'Corporate Parties',
    description: 'Neat round dining tables facing a clean red stage platform in the ballroom.',
  },
  {
    url: '/uploads/real/real-ganpati-altar.jpg',
    title: 'Carved Wooden Ganpati & Pooja Altar',
    category: 'Festival Decor',
    description: 'Carved wood backdrop decorated with banana leaves, mogra flowers and brass lamps.',
  },
  {
    url: '/uploads/real/real-palace-jali-ivory-stage.jpg',
    title: 'Cream Carved Jali Wedding Stage',
    category: 'Weddings',
    description: 'Warm cream carved arches with soft golden lighting and flower stands.',
  },
  {
    url: '/uploads/IMG-20251211-WA0020.jpg',
    title: 'Pink & Gold Shimmer Balloon Stage',
    category: 'Birthdays',
    description: 'Sparkly backdrop framed with bright pink, purple and gold balloons.',
  },
  {
    url: '/uploads/IMG-20260414-WA0019.jpg',
    title: 'Yellow Floral Ring Haldi Seat',
    category: 'Haldi & Mehendi',
    description: 'Round yellow-and-white flower ring backdrop with brass bells and yellow cushions.',
  },
  {
    url: '/uploads/IMG-20260307-WA0010.jpg',
    title: 'Clean White Arch Engagement Stage',
    category: 'Engagements',
    description: 'Simple white arched stage trimmed lightly with pink and yellow blooms.',
  },
  {
    url: '/uploads/real/real-lotus-grand-stage.jpg',
    title: 'Ivory Lotus & Blush Floral Stage',
    category: 'Baby Showers',
    description: 'Hand-crafted ivory lotus centerpiece framed with blush floral garlands.',
  },
  {
    url: '/uploads/IMG-20251208-WA0020.jpg',
    title: 'Reflective Mirror Walkway & Chandeliers',
    category: 'VIP Events',
    description: 'Clean mirror aisle floor leading beneath overhead chandeliers.',
  },
  {
    url: '/uploads/real/real-floral-mandap-portrait.jpg',
    title: 'Banana Leaf & Rose Morning Mandap',
    category: 'Weddings',
    description: 'Traditional wedding mandap adorned with green banana leaves and pink roses.',
  },
  {
    url: '/uploads/IMG_20260425_183350.jpg',
    title: 'Cream Balloon 25th Celebration Stage',
    category: 'Birthdays',
    description: 'Soft golden curtains decorated with cream and pearl balloons for milestone parties.',
  },
  {
    url: '/uploads/IMG-20260414-WA0016.jpg',
    title: 'Yellow Haldi Frame & Marigold Platters',
    category: 'Haldi & Mehendi',
    description: 'Bright yellow haldi corner with marigold floor bowls and traditional signage.',
  },
  {
    url: '/uploads/IMG_20260513_115331.jpg',
    title: 'Colourful Festive Courtyard Canopy',
    category: 'Festival Decor',
    description: 'Cheerful pink, yellow, green and blue pleated shade drapes over a courtyard.',
  },
  {
    url: '/uploads/real/real-wooden-slatted-garden-stage.jpg',
    title: 'Garden Wooden Slats & Fairy Lights',
    category: 'Haldi & Mehendi',
    description: 'Warm garden sangeet and mehendi setup with hanging string bulbs.',
  },
  {
    url: '/uploads/real/real-mogra-entrance-gate.jpg',
    title: 'Mogra Garlands & Wooden Entrance Gate',
    category: 'Weddings',
    description: 'Fresh jasmine strings draped over rustic wooden wedding entrance doors.',
  },
];

const SEED_TO_REAL_MAP = {
  '/uploads/seed/hero-royal-mandap.jpg': '/uploads/real/real-palace-jali-ivory-stage.jpg',
  '/uploads/seed/reception-stage-gold.jpg': '/uploads/real/real-crimson-arch-chandelier-stage.jpg',
  '/uploads/seed/chandelier-lighting-aisle.jpg': '/uploads/real/real-night-chandelier-corridor.jpg',
  '/uploads/seed/floral-entrance-arch.jpg': '/uploads/real/real-crystal-drape-aisle.jpg',
  '/uploads/seed/ganpati-festival-mandap.jpg': '/uploads/real/real-ganpati-altar.jpg',
  '/uploads/seed/corporate-gala-decor.jpg': '/uploads/real/real-ivory-arch-lawn-stage.jpg',
  '/uploads/seed/haldi-marigold-courtyard.jpg': '/uploads/IMG-20260124-WA0037.jpg',
  '/uploads/seed/mehendi-lounge-setup.jpg': '/uploads/real/real-wooden-slatted-garden-stage.jpg',
  '/uploads/seed/engagement-floral-stage.jpg': '/uploads/IMG-20260124-WA0020.jpg',
};

function preferRealUrl(url, fallbackIndex = 0) {
  if (!url) {
    return CURATED_REAL_PORTRAITS[fallbackIndex % CURATED_REAL_PORTRAITS.length].url;
  }
  if (SEED_TO_REAL_MAP[url]) {
    return SEED_TO_REAL_MAP[url];
  }
  if (url.startsWith('/uploads/seed/')) {
    return CURATED_REAL_PORTRAITS[fallbackIndex % CURATED_REAL_PORTRAITS.length].url;
  }
  return url;
}

export default function HomePage() {
  const { settings } = useSite();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeProjectCat, setActiveProjectCat] = useState('All');
  const [activeServiceCat, setActiveServiceCat] = useState('All');
  const [activePortraitIdx, setActivePortraitIdx] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const [lightboxPool, setLightboxPool] = useState('showcase');

  const testimonialPrevRef = useRef(null);
  const testimonialNextRef = useRef(null);

  useEffect(() => {
    let active = true;
    publicApi
      .getHomepage()
      .then((res) => {
        if (active) setData(res);
      })
      .catch(() => {
        if (active) setData(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const content = data?.content || {};
  const services = data?.services || [];
  const projects = data?.projects || [];
  const testimonials = data?.testimonials || [];
  const gallery = data?.gallery || [];

  // Build balanced showcase pool interleaved across all event categories
  const showcaseImages = useMemo(() => {
    const map = new Map();
    const byCat = new Map();

    const addBucket = (url, title, category, description) => {
      if (!url || typeof url !== 'string') return;
      const key = url.trim();
      if (!key || map.has(key) || key.startsWith('/uploads/seed/')) return;
      const cat = category || 'Setups';
      const entry = {
        url: key,
        imageUrl: key,
        title: title || 'New Hanuman Decorators',
        category: cat,
        description: description || '',
      };
      map.set(key, entry);
      if (!byCat.has(cat)) byCat.set(cat, []);
      byCat.get(cat).push(entry);
    };

    // Lead with curated highlights spanning every category
    CURATED_REAL_PORTRAITS.forEach((item) =>
      addBucket(item.url, item.title, item.category, item.description)
    );
    projects.forEach((p) => addBucket(p.coverImageUrl, p.title, p.category, p.location));
    services.forEach((s) => addBucket(s.coverImageUrl, s.title, s.category, s.shortDescription));
    gallery.forEach((g) => addBucket(g.imageUrl, g.title, g.category, g.description));

    // Round-robin interleave across buckets so scroll ribbons display balanced variety
    const buckets = Array.from(byCat.values());
    const result = [];
    let round = 0;
    while (result.length < 32) {
      let pushed = false;
      for (const bucket of buckets) {
        if (round < bucket.length) {
          result.push(bucket[round]);
          pushed = true;
          if (result.length >= 32) break;
        }
      }
      if (!pushed) break;
      round += 1;
    }

    return result;
  }, [gallery, projects, services]);

  // Curated portrait options for the Intro "The Atelier" interactive portrait showcase
  const atelierPortraits = useMemo(() => {
    const hasCustomIntro =
      content.introImageUrl && !content.introImageUrl.startsWith('/uploads/seed/');
    const primary = hasCustomIntro
      ? content.introImageUrl
      : '/uploads/real/real-night-chandelier-corridor.jpg';

    const preferredIds = [
      '/uploads/real/real-crystal-drape-aisle.jpg',
      '/uploads/real/real-chandelier-walkway.jpg',
      '/uploads/real/real-floral-mandap-portrait.jpg',
      '/uploads/real/real-ganpati-altar.jpg',
    ];

    const prioritized = preferredIds
      .map((u) => showcaseImages.find((img) => img.url === u))
      .filter(Boolean);

    const rest = showcaseImages.filter(
      (img) => img.url !== primary && !preferredIds.includes(img.url)
    );

    const candidates = [
      {
        url: primary,
        title: hasCustomIntro
          ? content.introHeading || 'Signature Atelier Architecture'
          : 'Twilight Crystal Chandelier Corridor',
        category: 'The Atelier',
      },
      ...prioritized,
      ...rest,
    ];
    return candidates.slice(0, 5);
  }, [content.introImageUrl, content.introHeading, showcaseImages]);

  const activePortrait = atelierPortraits[activePortraitIdx] || atelierPortraits[0];
  const secondaryAtelierPortrait =
    atelierPortraits[(activePortraitIdx + 1) % atelierPortraits.length] || atelierPortraits[0];

  const projectCategories = useMemo(() => {
    const present = new Set(projects.map((p) => p.category).filter(Boolean));
    const ordered = EVENT_CATEGORIES.filter((c) => present.has(c));
    const extras = Array.from(present).filter((c) => !EVENT_CATEGORIES.includes(c));
    return ['All', ...ordered, ...extras];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const list =
      activeProjectCat === 'All'
        ? projects
        : projects.filter((p) => p.category === activeProjectCat);
    return list.slice(0, 6);
  }, [projects, activeProjectCat]);

  const serviceCategories = useMemo(() => {
    const present = new Set(services.map((s) => s.category).filter(Boolean));
    const ordered = EVENT_CATEGORIES.filter((c) => present.has(c));
    const extras = Array.from(present).filter((c) => !EVENT_CATEGORIES.includes(c));
    return ['All', ...ordered, ...extras];
  }, [services]);

  const featuredServices = useMemo(() => {
    if (activeServiceCat !== 'All') {
      return services.filter((s) => s.category === activeServiceCat);
    }
    const featured = services.filter((s) => s.isFeatured);
    return (featured.length ? featured : services).slice(0, 6);
  }, [services, activeServiceCat]);

  const lightingPhotos = useMemo(() => {
    const list = gallery.filter((g) => g.category === 'Lightings' && g.imageUrl);
    if (list.length > 0) {
      return list.map((g) => ({
        url: g.imageUrl,
        imageUrl: g.imageUrl,
        title: g.title,
        category: g.category,
        description: g.description,
      }));
    }
    return CURATED_REAL_PORTRAITS.filter((item) => item.category === 'Lightings');
  }, [gallery]);

  const socialTiles = useMemo(() => {
    const customCmsTiles = (content.instagramImages || []).filter(
      (t) => t.url && !t.url.startsWith('/uploads/seed/')
    );
    if (customCmsTiles.length >= 8) return customCmsTiles;
    const seen = new Set(customCmsTiles.map((t) => t.url));
    const extras = showcaseImages
      .filter((img) => !seen.has(img.url))
      .slice(0, Math.max(0, 8 - customCmsTiles.length))
      .map((img) => ({
        url: img.url,
        caption: img.title,
      }));
    return [...customCmsTiles, ...extras];
  }, [content.instagramImages, showcaseImages]);

  const orderedSections = useMemo(() => {
    const fallbackOrder = [
      { key: 'hero', visible: true, order: 0 },
      { key: 'intro', visible: true, order: 1 },
      { key: 'services', visible: true, order: 2 },
      { key: 'projects', visible: true, order: 3 },
      { key: 'whyChoose', visible: true, order: 4 },
      { key: 'stats', visible: true, order: 5 },
      { key: 'process', visible: true, order: 6 },
      { key: 'testimonials', visible: true, order: 7 },
      { key: 'enquiry', visible: true, order: 8 },
      { key: 'instagram', visible: true, order: 9 },
    ];
    const list = content.sections?.length ? content.sections : fallbackOrder;
    return [...list].filter((s) => s.visible !== false).sort((a, b) => a.order - b.order);
  }, [content.sections]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F5EF] flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-[#C5A15B] border-t-[#4A1026] rounded-full animate-spin" />
      </div>
    );
  }

  const openLightboxByUrl = (url) => {
    setLightboxPool('showcase');
    const idx = showcaseImages.findIndex((img) => img.url === url);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const openShowcaseIndex = (idx) => {
    setLightboxPool('showcase');
    setLightboxIndex(idx);
  };

  const openLightingLightbox = (idx) => {
    setLightboxPool('lightings');
    setLightboxIndex(idx);
  };

  const renderSection = (key) => {
    switch (key) {
      case 'hero':
        return (
          <HeroSection
            key="hero"
            content={content}
            extraPortraits={showcaseImages}
          />
        );

      case 'intro':
        return (
          <div key="intro">
            {/* Mobile-Only Quick Category Story Strip (App-like thumb navigation) */}
            <section className="lg:hidden bg-[#220611] py-4 border-b border-[#C5A15B]/30">
              <div className="flex gap-3.5 overflow-x-auto no-scrollbar px-4">
                {[
                  { cat: 'Lightings', label: 'Lightings', img: '/uploads/lightings/IMG_20261108_230123.jpg' },
                  { cat: 'Weddings', label: 'Weddings', img: '/uploads/real/real-crimson-arch-chandelier-stage.jpg' },
                  { cat: 'Haldi & Mehendi', label: 'Haldi', img: '/uploads/IMG-20260124-WA0037.jpg' },
                  { cat: 'Birthdays', label: 'Birthdays', img: '/uploads/IMG-20251211-WA0025.jpg' },
                  { cat: 'Engagements', label: 'Engagements', img: '/uploads/IMG-20260124-WA0020.jpg' },
                  { cat: 'Baby Showers', label: 'Baby Shower', img: '/uploads/IMG_20260125_090110.jpg' },
                  { cat: 'Corporate Parties', label: 'Corporate', img: '/uploads/IMG_20261024_113621.jpg' },
                  { cat: 'Festival Decor', label: 'Festivals', img: '/uploads/real/real-ganpati-altar.jpg' },
                ].map((story) => (
                  <Link
                    key={story.cat}
                    to={`/gallery?category=${encodeURIComponent(story.cat)}`}
                    className="shrink-0 flex flex-col items-center gap-1.5 w-[70px]"
                  >
                    <span className="p-0.5 rounded-2xl border border-[#C5A15B]/75 bg-[#4A1026] block w-16 h-16 overflow-hidden shadow-sm">
                      <SmartImage
                        src={story.img}
                        alt={story.label}
                        width={180}
                        className="w-full h-full rounded-[14px]"
                      />
                    </span>
                    <span className="text-[10px] tracking-wide text-[#E8D7B5] font-medium text-center truncate w-full">
                      {story.label}
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Intro / About Section — Sleek Landscape Showcase on Mobile (< lg), Layered Arch Portrait on Desktop (>= lg) */}
            <section
              id="after-hero"
              className="relative py-12 sm:py-18 lg:py-28 bg-[#F8F5EF] overflow-hidden"
            >
              {/* Ambient Bokeh Orbs behind glass portrait badges */}
              <div className="pointer-events-none absolute top-16 -left-20 w-96 h-96 rounded-full bg-[#C5A15B]/20 blur-[130px]" />
              <div className="pointer-events-none absolute bottom-10 right-0 w-96 h-96 rounded-full bg-[#D9A7A5]/25 blur-[130px]" />

              <div className="editorial-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
                {/* Mobile Sleek Landscape Preview Card (< lg) */}
                <div className="lg:hidden">
                  <div className="glass-ivory p-2 rounded-2xl shadow-editorial">
                    <div
                      onClick={() => openLightboxByUrl(activePortrait?.url)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openLightboxByUrl(activePortrait?.url);
                        }
                      }}
                      className="relative aspect-[16/10] rounded-xl overflow-hidden cursor-pointer"
                    >
                      <SmartImage
                        src={activePortrait?.url}
                        alt={activePortrait?.title || 'New Hanuman Decorators'}
                        className="w-full h-full"
                        width={850}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#171514]/80 via-transparent to-transparent" />
                      <span className="glass-pill absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-[#F8F5EF]">
                        <Expand className="w-3.5 h-3.5 text-[#E8D7B5]" />
                      </span>
                      <div className="glass-burgundy absolute bottom-3 left-3 right-3 px-3.5 py-2 rounded-xl">
                        <p className="text-[9px] uppercase tracking-[0.2em] text-[#C5A15B] font-semibold">
                          {activePortrait?.category || 'Setup Preview'}
                        </p>
                        <p className="font-display text-base text-[#F8F5EF] line-clamp-1">
                          {activePortrait?.title || 'Clean Floral Setup'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Desktop Layered Dual Arched Portrait Composition (>= lg untouched) */}
                <div className="hidden lg:block lg:col-span-6 relative pb-12">
                  <div className="relative max-w-[500px] mx-0">
                    {/* Ornamental Gold Halo */}
                    <div className="absolute -top-5 -left-5 right-8 bottom-8 rounded-t-[200px] rounded-b-3xl border border-[#C5A15B]/60 pointer-events-none" />

                    {/* Master Arched Portrait */}
                    <RevealImage className="relative aspect-[3/4] rounded-t-[190px] rounded-b-3xl shadow-editorial border border-[#C5A15B]/50">
                      <ScaleParallaxImage className="w-full h-[112%] -mt-[6%]" startScale={1.1} yShift={18}>
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activePortrait?.url}
                            initial={{ opacity: 0.3, scale: 1.04 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0.3 }}
                            transition={{ duration: 0.55 }}
                            className="w-full h-full cursor-pointer"
                            onClick={() => openLightboxByUrl(activePortrait?.url)}
                          >
                            <SmartImage
                              src={activePortrait?.url}
                              alt={activePortrait?.title || 'New Hanuman Decorators'}
                              className="w-full h-full"
                              width={1000}
                            />
                          </motion.div>
                        </AnimatePresence>
                      </ScaleParallaxImage>

                      <button
                        type="button"
                        onClick={() => openLightboxByUrl(activePortrait?.url)}
                        aria-label="Expand portrait"
                        className="glass-pill absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center text-[#F8F5EF] hover:scale-110 transition-transform"
                      >
                        <Expand className="w-4 h-4 text-[#E8D7B5]" />
                      </button>
                    </RevealImage>

                    {/* Overlapping Secondary Counter-Parallax Portrait */}
                    <ScrollTiltCard
                      initialRotate={4}
                      initialY={40}
                      className="absolute -bottom-6 -right-10 w-52 z-20"
                    >
                      <ParallaxFrame offset={-20} className="rounded-2xl glass-ivory p-2">
                        <button
                          type="button"
                          onClick={() => openLightboxByUrl(secondaryAtelierPortrait?.url)}
                          className="group relative block w-full aspect-[4/5] rounded-xl overflow-hidden border border-[#C5A15B]/45"
                        >
                          <SmartImage
                            src={secondaryAtelierPortrait?.url}
                            alt={secondaryAtelierPortrait?.title || 'Floral Detail'}
                            className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                            width={600}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#171514]/75 via-transparent to-transparent" />
                          <span className="absolute bottom-2 left-2.5 right-2.5 text-left text-[10px] uppercase tracking-[0.16em] text-[#E8D7B5] font-medium line-clamp-1">
                            {secondaryAtelierPortrait?.category || 'Highlight'}
                          </span>
                        </button>
                      </ParallaxFrame>
                    </ScrollTiltCard>

                    {/* Floating Glassmorphism Signature Card */}
                    <div className="glass-ivory absolute bottom-6 -left-6 z-20 px-5 py-4 rounded-2xl max-w-[260px]">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#A98748] font-semibold">
                        {settings?.marathiName || 'न्यू हनुमान डेकोरेटर्स'}
                      </p>
                      <p className="font-display text-lg text-[#4A1026] leading-snug mt-0.5 line-clamp-1">
                        {activePortrait?.title || 'Clean Floral Setup'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Simple Copy + Interactive Preview Selector */}
                <div className="lg:col-span-6 space-y-5 sm:space-y-6">
                  <SectionHeader
                    eyebrow={content.introEyebrow || 'ABOUT US'}
                    title={content.introHeading || 'Thoughtful Decor, Done Simply & Well.'}
                  />
                  <RevealBlock
                    delay={0.1}
                    className="space-y-3.5 sm:space-y-4 text-sm sm:text-base text-[#171514]/80 leading-relaxed"
                  >
                    <p>{content.introParagraph1}</p>
                    {content.introParagraph2 && <p>{content.introParagraph2}</p>}
                  </RevealBlock>

                  {/* Interactive Preview Strip */}
                  {atelierPortraits.length > 1 && (
                    <RevealBlock delay={0.15} className="pt-1">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#A98748] font-semibold mb-2.5">
                        Setup Previews
                      </p>
                      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                        {atelierPortraits.map((item, idx) => (
                          <button
                            key={item.url}
                            type="button"
                            onClick={() => setActivePortraitIdx(idx)}
                            className={`group relative w-12 h-12 sm:w-16 sm:h-20 rounded-xl overflow-hidden border transition-all duration-300 ${
                              activePortraitIdx === idx
                                ? 'border-[#4A1026] ring-2 ring-[#C5A15B] scale-105 shadow-gold'
                                : 'border-[#E8D7B5] opacity-70 hover:opacity-100'
                            }`}
                          >
                            <SmartImage
                              src={item.url}
                              alt={item.title}
                              width={220}
                              className="w-full h-full"
                            />
                          </button>
                        ))}
                      </div>
                    </RevealBlock>
                  )}

                  <RevealBlock delay={0.2} className="pt-2 flex flex-wrap items-center gap-3 sm:gap-5">
                    <Link
                      to={content.introCtaLink || '/about'}
                      className="inline-flex items-center gap-2.5 bg-[#4A1026] text-[#F8F5EF] px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#681C35] transition-colors shadow-editorial"
                    >
                      <span>{content.introCtaText || 'Read Our Story'}</span>
                      <ArrowRight className="w-4 h-4 text-[#C5A15B]" />
                    </Link>
                    <Link
                      to="/gallery"
                      className="glass-pill-light px-5 sm:px-6 py-3 sm:py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-semibold text-[#4A1026] hover:border-[#4A1026] transition-colors"
                    >
                      See All Photos
                    </Link>
                  </RevealBlock>
                </div>
              </div>
            </section>

            {/* Slanted Scroll-Driven Visual Ribbon Carousel */}
            <SlantedScrollCarousel
              images={showcaseImages}
              onSelectImage={openShowcaseIndex}
            />
          </div>
        );

      case 'services':
        return (
          <div key="services">
            <section className="relative py-14 sm:py-20 lg:py-28 bg-[#F8F5EF] border-b border-[#E8D7B5]/80 overflow-hidden">
              {/* Ambient Orbs for Frosted Glass Service Cards */}
              <div className="pointer-events-none absolute top-24 right-0 w-96 h-96 rounded-full bg-[#C5A15B]/20 blur-[130px]" />
              <div className="pointer-events-none absolute bottom-12 -left-16 w-80 h-80 rounded-full bg-[#681C35]/12 blur-[120px]" />

              <div className="editorial-container relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-6 sm:mb-8">
                  <SectionHeader
                    eyebrow={content.servicesEyebrow || 'WHAT WE DO'}
                    title={content.servicesHeading || 'Our Decoration & Lighting Services'}
                    subtitle={content.servicesSubtitle}
                  />
                  <Link
                    to="/services"
                    className="glass-pill-light self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 sm:py-3 rounded-full text-xs uppercase tracking-[0.2em] font-semibold text-[#4A1026] hover:bg-[#4A1026] hover:text-[#F8F5EF] transition-all shrink-0"
                  >
                    <span>All {services.length || 9} Services</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Celebration Category Pills (Horizontally swipeable on mobile) */}
                <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0 gap-2 mb-6 sm:mb-10">
                  {serviceCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveServiceCat(cat)}
                      className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.18em] transition-all duration-300 ${
                        activeServiceCat === cat
                          ? 'bg-[#4A1026] text-[#E8D7B5] shadow-editorial border border-[#4A1026]'
                          : 'glass-pill-light text-[#4A1026] hover:border-[#4A1026]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Horizontal Snap Deck on Mobile (< md), Multi-Column Grid on Tablet/Desktop */}
                <StaggerRevealGrid
                  key={activeServiceCat}
                  className="flex md:grid overflow-x-auto md:overflow-visible snap-x snap-mandatory md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-7 -mx-4 px-4 md:mx-0 md:px-0 pb-3 md:pb-0 no-scrollbar"
                >
                  {featuredServices.map((srv, idx) => (
                    <div
                      key={srv._id}
                      className="stagger-item shrink-0 w-[80vw] sm:w-[60vw] md:w-auto snap-start"
                    >
                      <Link
                        to={`/services/${srv.slug}`}
                        className="group glass-ivory rounded-2xl overflow-hidden h-full flex flex-col transition-transform duration-500 hover:-translate-y-1.5"
                      >
                        <div className="relative aspect-[16/11] overflow-hidden">
                          <SmartImage
                            src={preferRealUrl(srv.coverImageUrl, idx)}
                            alt={srv.title}
                            width={750}
                            className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#171514]/35 via-transparent to-transparent" />
                          <div className="glass-pill-light absolute top-3.5 left-3.5 px-3.5 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] text-[#4A1026] font-semibold">
                            {srv.category}
                          </div>
                        </div>
                        <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="font-display text-xl sm:text-2xl text-[#4A1026] group-hover:text-[#681C35] transition-colors">
                              {srv.title}
                            </h3>
                            <p className="mt-2 text-sm text-[#171514]/75 leading-relaxed line-clamp-3">
                              {srv.shortDescription}
                            </p>
                          </div>
                          <div className="mt-5 pt-3.5 border-t border-[#C5A15B]/30 flex items-center justify-between text-xs uppercase tracking-[0.2em] font-semibold text-[#4A1026]">
                            <span>View Photos &amp; Details</span>
                            <ArrowRight className="w-4 h-4 text-[#C5A15B] transition-transform duration-300 group-hover:translate-x-1.5" />
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
                </StaggerRevealGrid>
              </div>
            </section>

            {/* OUR SPECIALTY HIGHLIGHT: Building, Street & Event Lightings */}
            {lightingPhotos.length > 0 && (
              <section
                id="lightings-specialty"
                className="relative py-14 sm:py-20 lg:py-28 bg-[#1F0711] text-[#F8F5EF] overflow-hidden border-b border-[#C5A15B]/30"
              >
                <div className="pointer-events-none absolute -top-24 left-10 w-80 h-80 rounded-full bg-[#C5A15B]/25 blur-[130px]" />
                <div className="pointer-events-none absolute bottom-0 right-10 w-96 h-96 rounded-full bg-[#D9A7A5]/18 blur-[135px]" />

                <div className="editorial-container relative z-10">
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-12">
                    <div className="max-w-2xl">
                      <span className="glass-pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#C5A15B] font-semibold mb-4">
                        <Sparkles className="w-3.5 h-3.5 shrink-0" />
                        <span>Our Best-Known Work • Lightings Specialty</span>
                      </span>
                      <h2 className="font-display text-3xl sm:text-5xl text-[#F8F5EF] leading-[1.1]">
                        Building, Street &amp; Home Lightings
                      </h2>
                      <p className="mt-3 text-sm sm:text-base text-[#E8D7B5]/85 leading-relaxed">
                        Lighting up entire venues cleanly is what people know us best for — from wedding houses and showroom buildings to overhead street starlight canopies and riverfront lighting.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <Link
                        to="/gallery?category=Lightings"
                        className="inline-flex items-center gap-2 bg-[#C5A15B] text-[#171514] px-6 py-3 rounded-full text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E8D7B5] transition-colors shadow-gold"
                      >
                        <span>All {lightingPhotos.length} Lighting Photos</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        to="/services/building-street-event-lightings"
                        className="glass-pill px-5 py-3 rounded-full text-xs uppercase tracking-[0.18em] text-[#E8D7B5] hover:border-[#C5A15B] transition-colors"
                      >
                        Details
                      </Link>
                    </div>
                  </div>

                  {/* 4 Key Lighting Capabilities */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-7 sm:mb-10">
                    {[
                      { title: 'Showrooms & Hotels', note: 'Multi-floor U-swag curtains & neat outlines' },
                      { title: 'Home Wedding Lights', note: 'Diamond fairy grids across full family houses' },
                      { title: 'Street & Chowk Nets', note: 'Wide starlight canopies with globe lanterns' },
                      { title: 'Entrance & Bridges', note: 'Starry aisle gates & outdoor beam lighting' },
                    ].map((cap) => (
                      <div key={cap.title} className="glass-burgundy rounded-2xl p-3.5 sm:p-5">
                        <p className="font-display text-base sm:text-xl text-[#F8F5EF]">{cap.title}</p>
                        <p className="mt-1 text-[11px] sm:text-xs text-[#E8D7B5]/75 leading-relaxed">{cap.note}</p>
                      </div>
                    ))}
                  </div>

                  {/* Real Lighting Gallery Strip — Horizontal Snap Deck on Mobile, 4-Column Grid on sm+ */}
                  <div className="flex sm:grid overflow-x-auto sm:overflow-visible snap-x snap-mandatory sm:grid-cols-4 gap-3 sm:gap-5 -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0 no-scrollbar">
                    {lightingPhotos.slice(0, 8).map((item, idx) => (
                      <button
                        key={item.url}
                        type="button"
                        onClick={() => openLightingLightbox(idx)}
                        className="group relative shrink-0 w-[64vw] sm:w-auto snap-start aspect-[3/4] sm:aspect-[4/5] rounded-2xl overflow-hidden border border-[#C5A15B]/35 text-left focus:outline-none focus:ring-2 focus:ring-[#C5A15B]"
                      >
                        <SmartImage
                          src={item.url}
                          alt={item.title}
                          width={750}
                          className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#171514]/85 via-transparent to-transparent" />
                        <span className="glass-pill absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center text-[#E8D7B5] opacity-85 group-hover:scale-110 transition-transform">
                          <Expand className="w-3.5 h-3.5" />
                        </span>
                        <div className="glass-burgundy absolute bottom-2.5 left-2.5 right-2.5 px-3 py-2 rounded-xl">
                          <p className="font-display text-xs sm:text-base text-[#F8F5EF] line-clamp-1">
                            {item.title}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            )}
          </div>
        );

      case 'projects':
        return (
          <div key="projects">
            <section className="relative py-14 sm:py-20 lg:py-28 bg-[#FDFBF7] overflow-hidden">
              <div className="pointer-events-none absolute top-16 left-1/4 w-96 h-96 rounded-full bg-[#E8D7B5]/40 blur-[130px]" />

              <div className="editorial-container relative z-10">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-8 mb-8 sm:mb-12">
                  <SectionHeader
                    eyebrow={content.projectsEyebrow || 'RECENT SETUPS'}
                    title={content.projectsHeading || 'Featured Event Setups'}
                    subtitle={content.projectsSubtitle}
                  />
                  <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0 gap-2">
                    {projectCategories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setActiveProjectCat(cat)}
                        className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.18em] transition-all duration-300 ${
                          activeProjectCat === cat
                            ? 'bg-[#4A1026] text-[#E8D7B5] shadow-editorial border border-[#4A1026]'
                            : 'glass-pill-light text-[#4A1026] hover:border-[#4A1026]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Horizontal Snap Deck on Mobile (< md), Asymmetrical Portfolio Grid on md+ */}
                <div className="flex md:grid overflow-x-auto md:overflow-visible snap-x snap-mandatory md:grid-cols-12 gap-4 md:gap-6 -mx-4 px-4 md:mx-0 md:px-0 pb-3 md:pb-0 no-scrollbar">
                  {filteredProjects.map((project, idx) => {
                    const spanClass =
                      project.layoutSize === 'wide' || idx === 0
                        ? 'md:col-span-7 md:aspect-[16/10]'
                        : project.layoutSize === 'portrait'
                        ? 'md:col-span-5 md:aspect-auto md:min-h-[380px]'
                        : 'md:col-span-6 md:aspect-[16/11]';

                    return (
                      <motion.div
                        layout
                        key={project._id}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.65 }}
                        className={`group relative shrink-0 w-[82vw] sm:w-[64vw] md:w-auto aspect-[4/5] snap-start overflow-hidden rounded-2xl border border-[#C5A15B]/40 bg-[#171514] shadow-editorial ${spanClass}`}
                      >
                        <Link to={`/projects/${project.slug}`} className="block w-full h-full">
                          <SmartImage
                            src={preferRealUrl(project.coverImageUrl, idx)}
                            alt={project.title}
                            width={1000}
                            className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#171514]/80 via-[#171514]/15 to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />

                          <div className="glass-burgundy absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-5 sm:left-5 sm:right-5 p-4 sm:p-5 rounded-xl flex items-end justify-between gap-3 transition-transform duration-500 group-hover:-translate-y-1">
                            <div>
                              <span className="inline-block text-[10px] uppercase tracking-[0.24em] text-[#C5A15B] mb-1">
                                {project.category}
                              </span>
                              <h3 className="font-display text-lg sm:text-2xl text-[#F8F5EF] leading-tight">
                                {project.title}
                              </h3>
                              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#E8D7B5]/85">
                                <MapPin className="w-3.5 h-3.5 text-[#C5A15B]" />
                                <span>{project.location}</span>
                              </p>
                            </div>
                            <span className="glass-pill w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#E8D7B5] shrink-0 group-hover:bg-[#C5A15B] group-hover:text-[#171514] transition-colors">
                              <ArrowRight className="w-4 h-4" />
                            </span>
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="mt-12 text-center">
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-[#4A1026] text-[#4A1026] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#4A1026] hover:text-[#E8D7B5] transition-colors"
                  >
                    <span>See All Event Work</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </section>

            {/* 3D Spotlight Slider */}
            <SignaturePerspectiveSlider
              images={showcaseImages}
              onSelectImage={openShowcaseIndex}
            />
          </div>
        );

      case 'whyChoose':
        return (
          <section
            key="whyChoose"
            className="relative py-14 sm:py-20 lg:py-28 bg-[#F3EBDD]/75 border-t border-[#E8D7B5]/80 overflow-hidden"
          >
            {/* Ambient Orbs to bring glassmorphism cards alive */}
            <div className="pointer-events-none absolute top-10 left-12 w-80 h-80 rounded-full bg-[#C5A15B]/25 blur-[120px]" />
            <div className="pointer-events-none absolute bottom-10 right-16 w-96 h-96 rounded-full bg-[#681C35]/15 blur-[130px]" />

            <div className="editorial-container relative z-10">
              <SectionHeader
                eyebrow={content.whyChooseEyebrow || 'THE NHD STANDARD'}
                title={content.whyChooseHeading || 'Why Families & Hosts Trust Us'}
                subtitle={content.whyChooseSubtitle}
                centered
              />

              <StaggerRevealGrid className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {(content.whyChooseItems || []).map((item, idx) => {
                  const IconComp = LucideIcons[item.icon] || Sparkles;
                  return (
                    <div
                      key={item._id || idx}
                      className="stagger-item glass-ivory rounded-2xl p-5 sm:p-7 transition-all duration-300 hover:-translate-y-1.5"
                    >
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl border border-[#C5A15B]/55 bg-[#FDFBF7]/80 flex items-center justify-center text-[#4A1026] mb-4 sm:mb-5 shadow-sm">
                        <IconComp className="w-5 h-5 text-[#A98748]" />
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl text-[#4A1026] font-medium">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#171514]/75 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </StaggerRevealGrid>
            </div>
          </section>
        );

      case 'stats': {
        const statsList = content.stats || [];
        if (!statsList.length) return null;
        return (
          <section
            key="stats"
            className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-[#F3EBDD] via-[#F8F5EF] to-[#F3EBDD] border-y border-[#C5A15B]/45 overflow-hidden"
          >
            <div className="pointer-events-none absolute inset-0 flex justify-center">
              <div className="w-[40rem] h-40 bg-[#C5A15B]/20 blur-[90px]" />
            </div>
            <div className="editorial-container relative z-10">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-center">
                {statsList.map((stat, idx) => (
                  <RevealBlock
                    key={stat._id || idx}
                    delay={idx * 0.07}
                    className="glass-ivory rounded-2xl py-5 px-3 sm:py-6 sm:px-4 space-y-1.5 sm:space-y-2"
                  >
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix || '+'}
                      isPlaceholder={stat.isPlaceholder}
                    />
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#681C35] font-semibold">
                      {stat.label}
                    </p>
                  </RevealBlock>
                ))}
              </div>
            </div>
          </section>
        );
      }

      case 'process':
        return <ProcessTimelineSection key="process" content={content} />;

      case 'testimonials': {
        const portraitBackdrop =
          showcaseImages[1]?.url || '/uploads/seed/hero-royal-mandap.jpg';

        return (
          <section
            id="testimonials"
            key="testimonials"
            className="relative py-14 sm:py-20 lg:py-28 bg-[#220611] text-[#F8F5EF] overflow-hidden"
          >
            {/* Atmospheric Blurred Floral Backdrop for Luminous Glassmorphism */}
            <div className="pointer-events-none absolute inset-0 opacity-30">
              <SmartImage
                src={portraitBackdrop}
                alt=""
                width={700}
                className="w-full h-full blur-2xl scale-110"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#171514]/80 via-[#2F0817]/75 to-[#171514]/90" />
            <div className="pointer-events-none absolute top-16 left-10 w-80 h-80 rounded-full bg-[#C5A15B]/22 blur-[125px]" />
            <div className="pointer-events-none absolute bottom-10 right-10 w-96 h-96 rounded-full bg-[#D9A7A5]/18 blur-[130px]" />

            <div className="editorial-container relative z-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
                <SectionHeader
                  eyebrow={content.testimonialsEyebrow || 'CLIENT REFLECTIONS'}
                  title={content.testimonialsHeading || 'Words of Appreciation'}
                  subtitle={content.testimonialsSubtitle}
                  light
                />

                {testimonials.length > 0 && (
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      ref={testimonialPrevRef}
                      type="button"
                      aria-label="Previous testimonial"
                      className="glass-pill w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[#E8D7B5] hover:bg-[#C5A15B] hover:text-[#171514] transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      ref={testimonialNextRef}
                      type="button"
                      aria-label="Next testimonial"
                      className="glass-pill w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[#E8D7B5] hover:bg-[#C5A15B] hover:text-[#171514] transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>

              {testimonials.length > 0 ? (
                <Swiper
                  modules={[Autoplay, Pagination, Navigation]}
                  spaceBetween={20}
                  slidesPerView={1}
                  breakpoints={{
                    768: { slidesPerView: 2, spaceBetween: 24 },
                    1200: { slidesPerView: testimonials.length >= 3 ? 3 : 2, spaceBetween: 24 },
                  }}
                  autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
                  pagination={{ clickable: true }}
                  onBeforeInit={(swiper) => {
                    swiper.params.navigation.prevEl = testimonialPrevRef.current;
                    swiper.params.navigation.nextEl = testimonialNextRef.current;
                  }}
                  navigation={{
                    prevEl: testimonialPrevRef.current,
                    nextEl: testimonialNextRef.current,
                  }}
                  className="pb-12 sm:pb-14"
                >
                  {testimonials.map((t, idx) => {
                    const fallbackPortrait =
                      showcaseImages[idx % Math.max(1, showcaseImages.length)]?.url;
                    const avatarSrc = t.customerPhotoUrl || fallbackPortrait;

                    return (
                      <SwiperSlide key={t._id} className="h-auto">
                        <div className="glass-burgundy rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between transition-transform duration-500 hover:-translate-y-1">
                          <div>
                            <div className="flex items-center justify-between gap-4 mb-4 sm:mb-5">
                              <div className="flex items-center gap-1">
                                {Array.from({ length: t.rating || 5 }).map((_, i) => (
                                  <Star
                                    key={i}
                                    className="w-4 h-4 fill-[#C5A15B] text-[#C5A15B]"
                                  />
                                ))}
                              </div>
                              <Quote className="w-6 h-6 text-[#C5A15B]/50" />
                            </div>
                            <p className="font-display text-lg sm:text-2xl italic text-[#F8F5EF] leading-relaxed">
                              “{t.review}”
                            </p>
                          </div>

                          <div className="mt-6 sm:mt-7 pt-4 sm:pt-5 border-t border-[#E8D7B5]/20 flex items-center gap-4">
                            {avatarSrc && (
                              <div className="p-0.5 rounded-full border border-[#C5A15B]/75 shrink-0">
                                <SmartImage
                                  src={avatarSrc}
                                  alt={t.customerName}
                                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full"
                                  width={160}
                                />
                              </div>
                            )}
                            <div>
                              <p className="text-sm font-semibold text-[#F8F5EF]">
                                {t.customerName}
                              </p>
                              <p className="text-xs text-[#C5A15B] uppercase tracking-wider mt-0.5">
                                {t.eventType}
                                {t.eventDate ? ` • ${t.eventDate}` : ''}
                              </p>
                            </div>
                          </div>
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
              ) : (
                /* Celebration Portrait Slider + Glassmorphism Verified Stories Panel when DB has no reviews yet */
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-5">
                    <div className="glass-burgundy p-2.5 sm:p-3 rounded-t-[130px] sm:rounded-t-[170px] rounded-b-3xl max-w-[300px] sm:max-w-[380px] mx-auto">
                      <Swiper
                        modules={[Autoplay, EffectFade, Pagination]}
                        effect="fade"
                        fadeEffect={{ crossFade: true }}
                        autoplay={{ delay: 3600, disableOnInteraction: false }}
                        pagination={{ clickable: true }}
                        loop
                        className="aspect-[3/4] rounded-t-[120px] sm:rounded-t-[158px] rounded-b-2xl overflow-hidden"
                      >
                        {showcaseImages.slice(0, 6).map((img, i) => (
                          <SwiperSlide key={img.url || i} className="relative">
                            <SmartImage
                              src={img.url}
                              alt={img.title}
                              width={800}
                              className="w-full h-full"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#171514]/80 via-transparent to-transparent" />
                            <div className="glass-pill absolute bottom-8 sm:bottom-9 left-3 right-3 sm:left-4 sm:right-4 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl">
                              <span className="block text-[9px] uppercase tracking-[0.22em] text-[#C5A15B]">
                                {img.category}
                              </span>
                              <p className="font-display text-base sm:text-lg text-[#F8F5EF] line-clamp-1">
                                {img.title}
                              </p>
                            </div>
                          </SwiperSlide>
                        ))}
                      </Swiper>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <RevealBlock className="glass-burgundy rounded-2xl p-6 sm:p-10 space-y-5 sm:space-y-6">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#C5A15B] text-[#C5A15B]" />
                        ))}
                        <span className="sm:ml-2 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#E8D7B5]/85">
                          Trusted Family Feedback
                        </span>
                      </div>

                      <p className="font-display text-xl sm:text-3xl italic text-[#F8F5EF] leading-relaxed">
                        “Every wedding mandap, yellow haldi corner, birthday balloon arch, and hall stage we prepare is done with neat work and care.”
                      </p>

                      <p className="text-sm text-[#E8D7B5]/80 leading-relaxed max-w-2xl">
                        Families and event organizers share real feedback here after their function. New reviews added from the Admin panel show up here automatically.
                      </p>

                      <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                        <a
                          href="#enquiry"
                          className="inline-flex items-center justify-center gap-2.5 bg-[#C5A15B] text-[#171514] px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#E8D7B5] transition-colors shadow-gold"
                        >
                          <span>Book With Us</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>
                        <Link
                          to="/projects"
                          className="glass-pill text-center px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] text-[#E8D7B5] hover:border-[#C5A15B] transition-colors"
                        >
                          See Our Setups
                        </Link>
                      </div>
                    </RevealBlock>
                  </div>
                </div>
              )}
            </div>
          </section>
        );
      }

      case 'enquiry':
        return (
          <section
            id="enquiry"
            key="enquiry"
            className="relative py-14 sm:py-20 lg:py-28 bg-[#F3EBDD]/75 border-t border-[#E8D7B5] overflow-hidden"
          >
            {/* Ambient Orbs behind Frosted Enquiry Form */}
            <div className="pointer-events-none absolute -top-20 right-10 w-96 h-96 rounded-full bg-[#C5A15B]/22 blur-[130px]" />
            <div className="pointer-events-none absolute bottom-0 -left-16 w-80 h-80 rounded-full bg-[#681C35]/15 blur-[120px]" />

            <div className="editorial-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
              <div className="lg:col-span-5 space-y-5 sm:space-y-6">
                <SectionHeader
                  eyebrow={content.enquiryEyebrow || 'GET IN TOUCH'}
                  title={content.enquiryHeading || "Let's Plan Your Event Decor."}
                  subtitle={content.enquirySubtitle}
                />

                <div className="glass-burgundy rounded-2xl text-[#F8F5EF] p-6 sm:p-7 space-y-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-[#C5A15B]">
                    Contact Us Directly
                  </p>
                  {settings?.phone && (
                    <a
                      href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                      className="flex items-center gap-3 text-sm text-[#E8D7B5] hover:text-white"
                    >
                      <Phone className="w-4 h-4 text-[#C5A15B]" />
                      <span>{settings.phone}</span>
                    </a>
                  )}
                  {settings?.email && (
                    <a
                      href={`mailto:${settings.email}`}
                      className="flex items-center gap-3 text-sm text-[#E8D7B5] hover:text-white"
                    >
                      <Mail className="w-4 h-4 text-[#C5A15B]" />
                      <span>{settings.email}</span>
                    </a>
                  )}
                  {settings?.businessHours && (
                    <p className="text-xs text-[#E8D7B5]/75 pt-2 border-t border-[#C5A15B]/25">
                      {settings.businessHours}
                    </p>
                  )}
                  <a
                    href={buildWhatsAppUrl(settings?.whatsappNumber)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block mt-2 text-xs uppercase tracking-[0.2em] text-[#C5A15B] border-b border-[#C5A15B] pb-1 hover:text-[#F8F5EF]"
                  >
                    Chat on WhatsApp →
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <EnquiryForm sourcePage="homepage" glass />
              </div>
            </div>
          </section>
        );

      case 'instagram':
        return (
          <section
            key="instagram"
            className="relative py-14 sm:py-20 lg:py-24 bg-[#F8F5EF] border-t border-[#E8D7B5] overflow-hidden"
          >
            <div className="editorial-container">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12">
                <SectionHeader
                  eyebrow={content.instagramEyebrow || 'INSTAGRAM'}
                  title={content.instagramHeading || 'Follow Our Recent Work.'}
                  subtitle={content.instagramSubtitle}
                />
                <a
                  href={
                    settings?.instagramUrl && settings.instagramUrl !== 'https://instagram.com'
                      ? settings.instagramUrl
                      : 'https://www.instagram.com/new_hanuman_decorators/'
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#4A1026] text-[#E8D7B5] px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#681C35] transition-colors shrink-0 shadow-editorial w-full sm:w-auto"
                >
                  <Instagram className="w-4 h-4 text-[#C5A15B]" />
                  <span>
                    {content.instagramHandle &&
                    content.instagramHandle !== '@newhanumandecorators'
                      ? content.instagramHandle
                      : '@new_hanuman_decorators'}
                  </span>
                </a>
              </div>

              <StaggerRevealGrid className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                {socialTiles.map((img, idx) => (
                  <a
                    key={img._id || `${img.url}-${idx}`}
                    href={
                      img.link ||
                      (settings?.instagramUrl && settings.instagramUrl !== 'https://instagram.com'
                        ? settings.instagramUrl
                        : 'https://www.instagram.com/new_hanuman_decorators/')
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="stagger-item group relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#E8D7B5] shadow-sm"
                  >
                    <SmartImage
                      src={img.url}
                      alt={img.caption || 'New Hanuman Decorators Instagram'}
                      width={550}
                      className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="glass-burgundy absolute inset-3 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center p-4 text-center">
                      <Instagram className="w-5 h-5 text-[#C5A15B] mb-2" />
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#F8F5EF] leading-relaxed">
                        {img.caption || 'View on Instagram'}
                      </span>
                    </div>
                  </a>
                ))}
              </StaggerRevealGrid>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <SEOHead pageKey="home" canonicalPath="/" />
      {orderedSections.map((s) => renderSection(s.key))}
      <Lightbox
        images={lightboxPool === 'lightings' ? lightingPhotos : showcaseImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(-1)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </>
  );
}

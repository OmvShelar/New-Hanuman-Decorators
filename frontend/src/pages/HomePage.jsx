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

const CURATED_SEED_PORTRAITS = [
  {
    url: '/uploads/seed/floral-entrance-arch.jpg',
    title: 'Grand Floral Welcome Corridor',
    category: 'Entrance Architecture',
    description: 'Lantern-lit floral archway crafted with fresh hydrangeas and roses.',
  },
  {
    url: '/uploads/seed/hero-royal-mandap.jpg',
    title: 'Royal Carved Gold Mandap',
    category: 'Wedding Mandap',
    description: 'Hand-carved heritage pillars draped in rich burgundy velvet and blooms.',
  },
  {
    url: '/uploads/seed/jaimala-lotus-stage.jpg',
    title: 'Lotus Jaimala Amphitheatre',
    category: 'Ceremonial Stage',
    description: 'Illuminated lotus backdrop styled for twilight varmala ceremonies.',
  },
  {
    url: '/uploads/seed/chandelier-lighting-aisle.jpg',
    title: 'Crystal Chandelier Dining Aisle',
    category: 'Ambient Lighting',
    description: 'Warm fairy canopy and suspended crystal chandeliers over floral tables.',
  },
  {
    url: '/uploads/seed/reception-stage-gold.jpg',
    title: 'Champagne & Gold Reception Arch',
    category: 'Reception Stage',
    description: 'Sculpted champagne frame with cascading ivory botanicals.',
  },
  {
    url: '/uploads/seed/floral-ceiling-sangeet.jpg',
    title: 'Suspended Floral Sangeet Canopy',
    category: 'Sangeet & Mehendi',
    description: 'Lush overhead floral ceiling bathed in warm amber spotlights.',
  },
  {
    url: '/uploads/seed/haldi-marigold-courtyard.jpg',
    title: 'Marigold & Brass Urli Haldi',
    category: 'Haldi Ceremony',
    description: 'Sunlit courtyard draped in fresh yellow & orange marigold garlands.',
  },
  {
    url: '/uploads/seed/pastel-floral-swing.jpg',
    title: 'Pastel Rose Floral Jhula',
    category: 'Mehendi Lounge',
    description: 'Hand-woven botanical swing accented with blush roses and mogra.',
  },
  {
    url: '/uploads/seed/candlelit-dining-pavilion.jpg',
    title: 'Candlelit Glass Pavilion',
    category: 'Hospitality Dining',
    description: 'Intimate evening dining tables glowing under warm taper candles.',
  },
  {
    url: '/uploads/seed/mehendi-lounge-setup.jpg',
    title: 'Sage & Champagne Mehendi Cabana',
    category: 'Mehendi Decor',
    description: 'Golden-hour garden lounge with floral bells and silk cushions.',
  },
  {
    url: '/uploads/seed/engagement-floral-stage.jpg',
    title: 'Blush Crescent Engagement Lounge',
    category: 'Engagement',
    description: 'Romantic rose velvet couple seating framed by candlelit florals.',
  },
  {
    url: '/uploads/seed/ganpati-festival-mandap.jpg',
    title: 'Heritage Ganpati Temple Mandap',
    category: 'Festival Decor',
    description: 'Carved antique gold torana with maroon silk drapes and brass diyas.',
  },
  {
    url: '/uploads/seed/corporate-gala-decor.jpg',
    title: 'Champagne Geometric Gala Stage',
    category: 'Corporate Gala',
    description: 'Architectural ballroom backdrop styled with refined ivory florals.',
  },
];

export default function HomePage() {
  const { settings } = useSite();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeProjectCat, setActiveProjectCat] = useState('All');
  const [activePortraitIdx, setActivePortraitIdx] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(-1);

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

  // Build rich deduplicated pool of images for portraits, slanted carousel, 3D slider, and Lightbox
  const showcaseImages = useMemo(() => {
    const map = new Map();
    const pushItem = (url, title, category, description) => {
      if (!url || typeof url !== 'string') return;
      const key = url.trim();
      if (!key || map.has(key)) return;
      map.set(key, {
        url: key,
        imageUrl: key,
        title: title || 'New Hanuman Decorators',
        category: category || 'Luxury Decor',
        description: description || '',
      });
    };

    gallery.forEach((g) => pushItem(g.imageUrl, g.title, g.category, g.description));
    projects.forEach((p) => {
      pushItem(p.coverImageUrl, p.title, p.category, p.location);
      (p.galleryImages || []).forEach((imgUrl, i) =>
        pushItem(imgUrl, `${p.title} • View ${i + 1}`, p.category, p.location)
      );
    });
    services.forEach((s) => pushItem(s.coverImageUrl, s.title, s.category, s.shortDescription));
    (content.instagramImages || []).forEach((img) =>
      pushItem(img.url, img.caption, 'Social Journal', '')
    );
    (content.heroSlides || []).forEach((slide) => {
      if (slide.mediaType !== 'video') {
        pushItem(slide.url, slide.caption, 'Signature Stage', '');
      }
    });
    CURATED_SEED_PORTRAITS.forEach((item) =>
      pushItem(item.url, item.title, item.category, item.description)
    );

    return Array.from(map.values());
  }, [gallery, projects, services, content.instagramImages, content.heroSlides]);

  // Curated portrait options for the Intro "The Atelier" interactive portrait showcase
  const atelierPortraits = useMemo(() => {
    const primary = content.introImageUrl || '/uploads/seed/floral-entrance-arch.jpg';
    const candidates = [
      {
        url: primary,
        title: content.introHeading || 'Signature Atelier Architecture',
        category: 'The Atelier',
      },
      ...showcaseImages.filter((img) => img.url !== primary),
    ];
    return candidates.slice(0, 5);
  }, [content.introImageUrl, content.introHeading, showcaseImages]);

  const activePortrait = atelierPortraits[activePortraitIdx] || atelierPortraits[0];
  const secondaryAtelierPortrait =
    atelierPortraits[(activePortraitIdx + 1) % atelierPortraits.length] || atelierPortraits[0];

  const projectCategories = useMemo(() => {
    const cats = new Set(projects.map((p) => p.category).filter(Boolean));
    return ['All', ...Array.from(cats)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const list =
      activeProjectCat === 'All'
        ? projects
        : projects.filter((p) => p.category === activeProjectCat);
    return list.slice(0, 6);
  }, [projects, activeProjectCat]);

  const featuredServices = useMemo(() => {
    const featured = services.filter((s) => s.isFeatured);
    return (featured.length ? featured : services).slice(0, 6);
  }, [services]);

  const socialTiles = useMemo(() => {
    const cmsTiles = content.instagramImages || [];
    if (cmsTiles.length >= 8) return cmsTiles;
    const seen = new Set(cmsTiles.map((t) => t.url));
    const extras = showcaseImages
      .filter((img) => !seen.has(img.url))
      .slice(0, Math.max(0, 8 - cmsTiles.length))
      .map((img) => ({
        url: img.url,
        caption: img.title,
      }));
    return [...cmsTiles, ...extras];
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
    const idx = showcaseImages.findIndex((img) => img.url === url);
    setLightboxIndex(idx >= 0 ? idx : 0);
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
            {/* Perfect Layered Portrait Showcase Section */}
            <section
              id="after-hero"
              className="relative py-20 lg:py-28 bg-[#F8F5EF] overflow-hidden"
            >
              {/* Ambient Bokeh Orbs behind glass portrait badges */}
              <div className="pointer-events-none absolute top-16 -left-20 w-96 h-96 rounded-full bg-[#C5A15B]/20 blur-[130px]" />
              <div className="pointer-events-none absolute bottom-10 right-0 w-96 h-96 rounded-full bg-[#D9A7A5]/25 blur-[130px]" />

              <div className="editorial-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                {/* Left: Layered Dual Portrait Composition with Glassmorphism Frame */}
                <div className="lg:col-span-6 relative pb-10 sm:pb-12">
                  <div className="relative max-w-[500px] mx-auto lg:mx-0">
                    {/* Ornamental Gold Halo */}
                    <div className="hidden sm:block absolute -top-5 -left-5 right-8 bottom-8 rounded-t-[200px] rounded-b-3xl border border-[#C5A15B]/60 pointer-events-none" />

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
                              alt={activePortrait?.title || 'New Hanuman Decorators Studio'}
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
                      className="hidden sm:block absolute -bottom-6 -right-6 md:-right-10 w-44 md:w-52 z-20"
                    >
                      <ParallaxFrame offset={-20} className="rounded-2xl glass-ivory p-2">
                        <button
                          type="button"
                          onClick={() => openLightboxByUrl(secondaryAtelierPortrait?.url)}
                          className="group relative block w-full aspect-[4/5] rounded-xl overflow-hidden border border-[#C5A15B]/45"
                        >
                          <SmartImage
                            src={secondaryAtelierPortrait?.url}
                            alt={secondaryAtelierPortrait?.title || 'Curated Floral Artistry'}
                            className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                            width={600}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#171514]/75 via-transparent to-transparent" />
                          <span className="absolute bottom-2.5 left-3 right-3 text-left text-[10px] uppercase tracking-[0.18em] text-[#E8D7B5] font-medium line-clamp-1">
                            {secondaryAtelierPortrait?.category || 'Bespoke Detail'}
                          </span>
                        </button>
                      </ParallaxFrame>
                    </ScrollTiltCard>

                    {/* Floating Glassmorphism Signature Card */}
                    <div className="glass-ivory absolute bottom-4 left-4 sm:bottom-6 sm:-left-6 z-20 px-5 py-4 rounded-2xl max-w-[260px]">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#A98748] font-semibold">
                        {settings?.marathiName || 'न्यू हनुमान डेकोरेटर्स'}
                      </p>
                      <p className="font-display text-lg text-[#4A1026] leading-snug mt-0.5 line-clamp-1">
                        {activePortrait?.title || 'Architectural Floral Craft'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Editorial Copy + Interactive Portrait Selector */}
                <div className="lg:col-span-6 space-y-6">
                  <SectionHeader
                    eyebrow={content.introEyebrow || 'THE ATELIER'}
                    title={content.introHeading || 'Creating Experiences Beyond Imagination.'}
                  />
                  <RevealBlock
                    delay={0.1}
                    className="space-y-4 text-sm sm:text-base text-[#171514]/80 leading-relaxed"
                  >
                    <p>{content.introParagraph1}</p>
                    {content.introParagraph2 && <p>{content.introParagraph2}</p>}
                  </RevealBlock>

                  {/* Interactive Portrait Strip */}
                  {atelierPortraits.length > 1 && (
                    <RevealBlock delay={0.15} className="pt-2">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#A98748] font-semibold mb-3">
                        Atelier Portrait Preview
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        {atelierPortraits.map((item, idx) => (
                          <button
                            key={item.url}
                            type="button"
                            onClick={() => setActivePortraitIdx(idx)}
                            className={`group relative w-14 h-16 sm:w-16 sm:h-20 rounded-xl overflow-hidden border transition-all duration-300 ${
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

                  <RevealBlock delay={0.2} className="pt-3 flex flex-wrap items-center gap-5">
                    <Link
                      to={content.introCtaLink || '/about'}
                      className="inline-flex items-center gap-3 bg-[#4A1026] text-[#F8F5EF] px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#681C35] transition-colors shadow-editorial"
                    >
                      <span>{content.introCtaText || 'Learn More'}</span>
                      <ArrowRight className="w-4 h-4 text-[#C5A15B]" />
                    </Link>
                    <Link
                      to="/gallery"
                      className="glass-pill-light px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold text-[#4A1026] hover:border-[#4A1026] transition-colors"
                    >
                      Browse Full Gallery
                    </Link>
                  </RevealBlock>
                </div>
              </div>
            </section>

            {/* Slanted Scroll-Driven Visual Ribbon Carousel */}
            <SlantedScrollCarousel
              images={showcaseImages}
              onSelectImage={(idx) => setLightboxIndex(idx)}
            />
          </div>
        );

      case 'services':
        return (
          <section
            key="services"
            className="relative py-20 lg:py-28 bg-[#F8F5EF] border-b border-[#E8D7B5]/80 overflow-hidden"
          >
            {/* Ambient Orbs for Frosted Glass Service Cards */}
            <div className="pointer-events-none absolute top-24 right-0 w-96 h-96 rounded-full bg-[#C5A15B]/20 blur-[130px]" />
            <div className="pointer-events-none absolute bottom-12 -left-16 w-80 h-80 rounded-full bg-[#681C35]/12 blur-[120px]" />

            <div className="editorial-container relative z-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                <SectionHeader
                  eyebrow={content.servicesEyebrow || 'CURATED EXPERTISE'}
                  title={content.servicesHeading || 'Signature Decoration Services'}
                  subtitle={content.servicesSubtitle}
                />
                <Link
                  to="/services"
                  className="glass-pill-light inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-semibold text-[#4A1026] hover:bg-[#4A1026] hover:text-[#F8F5EF] transition-all shrink-0"
                >
                  <span>Explore All {services.length || 14} Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <StaggerRevealGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {featuredServices.map((srv) => (
                  <div key={srv._id} className="stagger-item">
                    <Link
                      to={`/services/${srv.slug}`}
                      className="group glass-ivory rounded-2xl overflow-hidden h-full flex flex-col transition-transform duration-500 hover:-translate-y-1.5"
                    >
                      <div className="relative aspect-[16/11] overflow-hidden">
                        <SmartImage
                          src={srv.coverImageUrl}
                          alt={srv.title}
                          width={750}
                          className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#171514]/35 via-transparent to-transparent" />
                        <div className="glass-pill-light absolute top-3.5 left-3.5 px-3.5 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] text-[#4A1026] font-semibold">
                          {srv.category}
                        </div>
                      </div>
                      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-display text-2xl text-[#4A1026] group-hover:text-[#681C35] transition-colors">
                            {srv.title}
                          </h3>
                          <p className="mt-2.5 text-sm text-[#171514]/75 leading-relaxed line-clamp-3">
                            {srv.shortDescription}
                          </p>
                        </div>
                        <div className="mt-6 pt-4 border-t border-[#C5A15B]/30 flex items-center justify-between text-xs uppercase tracking-[0.2em] font-semibold text-[#4A1026]">
                          <span>View Details</span>
                          <ArrowRight className="w-4 h-4 text-[#C5A15B] transition-transform duration-300 group-hover:translate-x-1.5" />
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </StaggerRevealGrid>
            </div>
          </section>
        );

      case 'projects':
        return (
          <div key="projects">
            <section className="relative py-20 lg:py-28 bg-[#FDFBF7] overflow-hidden">
              <div className="pointer-events-none absolute top-16 left-1/4 w-96 h-96 rounded-full bg-[#E8D7B5]/40 blur-[130px]" />

              <div className="editorial-container relative z-10">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
                  <SectionHeader
                    eyebrow={content.projectsEyebrow || 'PORTFOLIO ARCHIVE'}
                    title={content.projectsHeading || 'Featured Celebrations'}
                    subtitle={content.projectsSubtitle}
                  />
                  <div className="flex flex-wrap gap-2">
                    {projectCategories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setActiveProjectCat(cat)}
                        className={`px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.18em] transition-all duration-300 ${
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

                {/* Asymmetrical Editorial Portfolio Grid with Frosted Glass Caption Overlays */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {filteredProjects.map((project, idx) => {
                    const spanClass =
                      project.layoutSize === 'wide' || idx === 0
                        ? 'md:col-span-7 aspect-[16/10]'
                        : project.layoutSize === 'portrait'
                        ? 'md:col-span-5 aspect-[4/5] md:aspect-auto md:min-h-[380px]'
                        : 'md:col-span-6 aspect-[16/11]';

                    return (
                      <motion.div
                        layout
                        key={project._id}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.65 }}
                        className={`group relative overflow-hidden rounded-2xl border border-[#C5A15B]/40 bg-[#171514] shadow-editorial ${spanClass}`}
                      >
                        <Link to={`/projects/${project.slug}`} className="block w-full h-full">
                          <SmartImage
                            src={project.coverImageUrl}
                            alt={project.title}
                            width={1000}
                            className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#171514]/80 via-[#171514]/15 to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />

                          <div className="glass-burgundy absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 p-4 sm:p-5 rounded-xl flex items-end justify-between gap-4 transition-transform duration-500 group-hover:-translate-y-1">
                            <div>
                              <span className="inline-block text-[10px] uppercase tracking-[0.24em] text-[#C5A15B] mb-1">
                                {project.category}
                              </span>
                              <h3 className="font-display text-xl sm:text-2xl text-[#F8F5EF] leading-tight">
                                {project.title}
                              </h3>
                              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#E8D7B5]/85">
                                <MapPin className="w-3.5 h-3.5 text-[#C5A15B]" />
                                <span>{project.location}</span>
                              </p>
                            </div>
                            <span className="glass-pill w-10 h-10 rounded-full flex items-center justify-center text-[#E8D7B5] shrink-0 group-hover:bg-[#C5A15B] group-hover:text-[#171514] transition-colors">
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
                    <span>View Complete Portfolio</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </section>

            {/* 3D Architectural Coverflow Perspective Slider */}
            <SignaturePerspectiveSlider
              images={showcaseImages}
              onSelectImage={(idx) => setLightboxIndex(idx)}
            />
          </div>
        );

      case 'whyChoose':
        return (
          <section
            key="whyChoose"
            className="relative py-20 lg:py-28 bg-[#F3EBDD]/75 border-t border-[#E8D7B5]/80 overflow-hidden"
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

              <StaggerRevealGrid className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {(content.whyChooseItems || []).map((item, idx) => {
                  const IconComp = LucideIcons[item.icon] || Sparkles;
                  return (
                    <div
                      key={item._id || idx}
                      className="stagger-item glass-ivory rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5"
                    >
                      <div className="w-12 h-12 rounded-xl border border-[#C5A15B]/55 bg-[#FDFBF7]/80 flex items-center justify-center text-[#4A1026] mb-5 shadow-sm">
                        <IconComp className="w-5 h-5 text-[#A98748]" />
                      </div>
                      <h3 className="font-display text-2xl text-[#4A1026] font-medium">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#171514]/75 leading-relaxed">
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
            className="relative py-16 lg:py-20 bg-gradient-to-r from-[#F3EBDD] via-[#F8F5EF] to-[#F3EBDD] border-y border-[#C5A15B]/45 overflow-hidden"
          >
            <div className="pointer-events-none absolute inset-0 flex justify-center">
              <div className="w-[40rem] h-40 bg-[#C5A15B]/20 blur-[90px]" />
            </div>
            <div className="editorial-container relative z-10">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
                {statsList.map((stat, idx) => (
                  <RevealBlock
                    key={stat._id || idx}
                    delay={idx * 0.07}
                    className="glass-ivory rounded-2xl py-6 px-4 space-y-2"
                  >
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix || '+'}
                      isPlaceholder={stat.isPlaceholder}
                    />
                    <p className="text-xs uppercase tracking-[0.22em] text-[#681C35] font-semibold">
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
            className="relative py-20 lg:py-28 bg-[#220611] text-[#F8F5EF] overflow-hidden"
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
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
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
                      className="glass-pill w-11 h-11 rounded-full flex items-center justify-center text-[#E8D7B5] hover:bg-[#C5A15B] hover:text-[#171514] transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      ref={testimonialNextRef}
                      type="button"
                      aria-label="Next testimonial"
                      className="glass-pill w-11 h-11 rounded-full flex items-center justify-center text-[#E8D7B5] hover:bg-[#C5A15B] hover:text-[#171514] transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>

              {testimonials.length > 0 ? (
                <Swiper
                  modules={[Autoplay, Pagination, Navigation]}
                  spaceBetween={24}
                  slidesPerView={1}
                  breakpoints={{
                    768: { slidesPerView: 2 },
                    1200: { slidesPerView: testimonials.length >= 3 ? 3 : 2 },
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
                  className="pb-14"
                >
                  {testimonials.map((t, idx) => {
                    const fallbackPortrait =
                      showcaseImages[idx % Math.max(1, showcaseImages.length)]?.url;
                    const avatarSrc = t.customerPhotoUrl || fallbackPortrait;

                    return (
                      <SwiperSlide key={t._id} className="h-auto">
                        <div className="glass-burgundy rounded-2xl p-7 sm:p-8 h-full flex flex-col justify-between transition-transform duration-500 hover:-translate-y-1">
                          <div>
                            <div className="flex items-center justify-between gap-4 mb-5">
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
                            <p className="font-display text-xl sm:text-2xl italic text-[#F8F5EF] leading-relaxed">
                              “{t.review}”
                            </p>
                          </div>

                          <div className="mt-7 pt-5 border-t border-[#E8D7B5]/20 flex items-center gap-4">
                            {avatarSrc && (
                              <div className="p-0.5 rounded-full border border-[#C5A15B]/75 shrink-0">
                                <SmartImage
                                  src={avatarSrc}
                                  alt={t.customerName}
                                  className="w-12 h-12 rounded-full"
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
                    <div className="glass-burgundy p-3 rounded-t-[170px] rounded-b-3xl max-w-[380px] mx-auto">
                      <Swiper
                        modules={[Autoplay, EffectFade, Pagination]}
                        effect="fade"
                        fadeEffect={{ crossFade: true }}
                        autoplay={{ delay: 3600, disableOnInteraction: false }}
                        pagination={{ clickable: true }}
                        loop
                        className="aspect-[3/4] rounded-t-[158px] rounded-b-2xl overflow-hidden"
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
                            <div className="glass-pill absolute bottom-9 left-4 right-4 px-4 py-2.5 rounded-xl">
                              <span className="block text-[9px] uppercase tracking-[0.22em] text-[#C5A15B]">
                                {img.category}
                              </span>
                              <p className="font-display text-lg text-[#F8F5EF] line-clamp-1">
                                {img.title}
                              </p>
                            </div>
                          </SwiperSlide>
                        ))}
                      </Swiper>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <RevealBlock className="glass-burgundy rounded-2xl p-8 sm:p-10 space-y-6">
                      <div className="flex items-center gap-1.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#C5A15B] text-[#C5A15B]" />
                        ))}
                        <span className="ml-2 text-[11px] uppercase tracking-[0.22em] text-[#E8D7B5]/85">
                          Authentic Family &amp; Host Stories
                        </span>
                      </div>

                      <p className="font-display text-2xl sm:text-3xl italic text-[#F8F5EF] leading-relaxed">
                        “Every wedding mandap, reception stage, and floral courtyard we craft is
                        built on trust, warmth, and timeless attention to detail.”
                      </p>

                      <p className="text-sm text-[#E8D7B5]/80 leading-relaxed max-w-2xl">
                        New Hanuman Decorators publishes only verified client stories submitted by
                        families and event hosts. Verified reviews added through the Studio Admin
                        CMS appear automatically in this interactive carousel.
                      </p>

                      <div className="pt-2 flex flex-wrap items-center gap-4">
                        <a
                          href="#enquiry"
                          className="inline-flex items-center gap-2.5 bg-[#C5A15B] text-[#171514] px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#E8D7B5] transition-colors shadow-gold"
                        >
                          <span>Plan Your Celebration</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>
                        <Link
                          to="/projects"
                          className="glass-pill px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] text-[#E8D7B5] hover:border-[#C5A15B] transition-colors"
                        >
                          Explore Real Events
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
            className="relative py-20 lg:py-28 bg-[#F3EBDD]/75 border-t border-[#E8D7B5] overflow-hidden"
          >
            {/* Ambient Orbs behind Frosted Enquiry Form */}
            <div className="pointer-events-none absolute -top-20 right-10 w-96 h-96 rounded-full bg-[#C5A15B]/22 blur-[130px]" />
            <div className="pointer-events-none absolute bottom-0 -left-16 w-80 h-80 rounded-full bg-[#681C35]/15 blur-[120px]" />

            <div className="editorial-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <SectionHeader
                  eyebrow={content.enquiryEyebrow || 'PRIVATE CONSULTATION'}
                  title={content.enquiryHeading || "Let's Create Something Unforgettable."}
                  subtitle={content.enquirySubtitle}
                />

                <div className="glass-burgundy rounded-2xl text-[#F8F5EF] p-7 space-y-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-[#C5A15B]">
                    Direct Studio Concierge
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
                    Message Directly on WhatsApp →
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
            className="relative py-20 lg:py-24 bg-[#F8F5EF] border-t border-[#E8D7B5] overflow-hidden"
          >
            <div className="editorial-container">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <SectionHeader
                  eyebrow={content.instagramEyebrow || 'SOCIAL JOURNAL'}
                  title={content.instagramHeading || 'Follow Our Creative Journey.'}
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
                  className="inline-flex items-center gap-2.5 bg-[#4A1026] text-[#E8D7B5] px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#681C35] transition-colors shrink-0 shadow-editorial"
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
        images={showcaseImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(-1)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </>
  );
}

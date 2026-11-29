import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import * as LucideIcons from 'lucide-react';
import {
  ArrowRight,
  MapPin,
  Instagram,
  Star,
  Sparkles,
  Phone,
  Mail,
} from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';

import { publicApi } from '../services/api';
import { useSite } from '../context/SiteContext';
import SEOHead from '../components/common/SEOHead';
import SmartImage from '../components/common/SmartImage';
import EnquiryForm from '../components/common/EnquiryForm';
import HeroSection from '../components/home/HeroSection';
import SectionHeader from '../components/home/SectionHeader';
import ProcessTimelineSection from '../components/home/ProcessTimelineSection';
import {
  RevealBlock,
  RevealImage,
  ParallaxFrame,
  AnimatedCounter,
} from '../components/animations/ScrollPrimitives';
import { buildWhatsAppUrl } from '../utils/media';

export default function HomePage() {
  const { settings } = useSite();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeProjectCat, setActiveProjectCat] = useState('All');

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

  const renderSection = (key) => {
    switch (key) {
      case 'hero':
        return <HeroSection key="hero" content={content} />;

      case 'intro':
        return (
          <section
            id="after-hero"
            key="intro"
            className="py-20 lg:py-28 bg-[#F8F5EF] overflow-hidden"
          >
            <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6 relative">
                <div className="relative">
                  <div className="hidden sm:block absolute -top-5 -left-5 right-8 bottom-8 border border-[#C5A15B]/65 pointer-events-none" />
                  <RevealImage className="relative aspect-[4/5] shadow-editorial">
                    <ParallaxFrame className="w-full h-[112%] -mt-[6%]" offset={24}>
                      <SmartImage
                        src={content.introImageUrl || '/uploads/seed/floral-entrance-arch.jpg'}
                        alt={content.introHeading || 'New Hanuman Decorators Studio'}
                        className="w-full h-full"
                        width={1000}
                      />
                    </ParallaxFrame>
                  </RevealImage>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <SectionHeader
                  eyebrow={content.introEyebrow || 'THE ATELIER'}
                  title={content.introHeading || 'Creating Experiences Beyond Imagination.'}
                />
                <RevealBlock delay={0.1} className="space-y-4 text-sm sm:text-base text-[#171514]/80 leading-relaxed">
                  <p>{content.introParagraph1}</p>
                  {content.introParagraph2 && <p>{content.introParagraph2}</p>}
                </RevealBlock>

                <RevealBlock delay={0.2} className="pt-3 flex flex-wrap items-center gap-6">
                  <Link
                    to={content.introCtaLink || '/about'}
                    className="inline-flex items-center gap-3 bg-[#4A1026] text-[#F8F5EF] px-7 py-3.5 text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#681C35] transition-colors"
                  >
                    <span>{content.introCtaText || 'Learn More'}</span>
                    <ArrowRight className="w-4 h-4 text-[#C5A15B]" />
                  </Link>
                  <div className="text-xs uppercase tracking-[0.2em] text-[#681C35]">
                    {settings?.marathiName || 'न्यू हनुमान डेकोरेटर्स'}
                  </div>
                </RevealBlock>
              </div>
            </div>
          </section>
        );

      case 'services':
        return (
          <section key="services" className="py-20 lg:py-28 bg-[#F3EBDD]/65 border-y border-[#E8D7B5]/80">
            <div className="editorial-container">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                <SectionHeader
                  eyebrow={content.servicesEyebrow || 'CURATED EXPERTISE'}
                  title={content.servicesHeading || 'Signature Decoration Services'}
                  subtitle={content.servicesSubtitle}
                />
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[#4A1026] hover:text-[#A98748] transition-colors shrink-0 border-b border-[#C5A15B] pb-1.5"
                >
                  <span>Explore All 14 Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {featuredServices.map((srv, idx) => (
                  <RevealBlock key={srv._id} delay={idx * 0.06}>
                    <Link
                      to={`/services/${srv.slug}`}
                      className="group block luxury-card h-full flex flex-col"
                    >
                      <div className="relative aspect-[16/11] overflow-hidden">
                        <SmartImage
                          src={srv.coverImageUrl}
                          alt={srv.title}
                          width={750}
                          className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute top-3 left-3 bg-[#F8F5EF]/92 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#4A1026] font-semibold border border-[#C5A15B]/50">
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
                        <div className="mt-6 pt-4 border-t border-[#E8D7B5] flex items-center justify-between text-xs uppercase tracking-[0.2em] font-semibold text-[#4A1026]">
                          <span>View Details</span>
                          <ArrowRight className="w-4 h-4 text-[#C5A15B] transition-transform duration-300 group-hover:translate-x-1.5" />
                        </div>
                      </div>
                    </Link>
                  </RevealBlock>
                ))}
              </div>
            </div>
          </section>
        );

      case 'projects':
        return (
          <section key="projects" className="py-20 lg:py-28 bg-[#F8F5EF]">
            <div className="editorial-container">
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
                      className={`px-4 py-2 text-[11px] uppercase tracking-[0.18em] border transition-all duration-300 ${
                        activeProjectCat === cat
                          ? 'bg-[#4A1026] text-[#E8D7B5] border-[#4A1026]'
                          : 'bg-[#FDFBF7] text-[#4A1026] border-[#E8D7B5] hover:border-[#C5A15B]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Asymmetrical Editorial Portfolio Grid */}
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
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.6 }}
                      className={`group relative overflow-hidden border border-[#E8D7B5] bg-[#171514] ${spanClass}`}
                    >
                      <Link to={`/projects/${project.slug}`} className="block w-full h-full">
                        <SmartImage
                          src={project.coverImageUrl}
                          alt={project.title}
                          width={1000}
                          className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#171514]/88 via-[#171514]/25 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex items-end justify-between gap-4">
                          <div>
                            <span className="inline-block text-[10px] uppercase tracking-[0.24em] text-[#C5A15B] mb-2">
                              {project.category}
                            </span>
                            <h3 className="font-display text-2xl sm:text-3xl text-[#F8F5EF] leading-tight">
                              {project.title}
                            </h3>
                            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#E8D7B5]/85">
                              <MapPin className="w-3.5 h-3.5 text-[#C5A15B]" />
                              <span>{project.location}</span>
                            </p>
                          </div>
                          <span className="w-10 h-10 border border-[#C5A15B]/70 flex items-center justify-center text-[#E8D7B5] shrink-0 group-hover:bg-[#C5A15B] group-hover:text-[#171514] transition-colors">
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
                  className="inline-flex items-center gap-3 px-8 py-4 border border-[#4A1026] text-[#4A1026] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#4A1026] hover:text-[#E8D7B5] transition-colors"
                >
                  <span>View Complete Portfolio</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        );

      case 'whyChoose':
        return (
          <section key="whyChoose" className="py-20 lg:py-28 bg-[#FDFBF7] border-t border-[#E8D7B5]/80">
            <div className="editorial-container">
              <SectionHeader
                eyebrow={content.whyChooseEyebrow || 'THE NHD STANDARD'}
                title={content.whyChooseHeading || 'Why Families & Hosts Trust Us'}
                subtitle={content.whyChooseSubtitle}
                centered
              />

              <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {(content.whyChooseItems || []).map((item, idx) => {
                  const IconComp = LucideIcons[item.icon] || Sparkles;
                  return (
                    <RevealBlock
                      key={item._id || idx}
                      delay={idx * 0.04}
                      className="bg-[#F8F5EF] border border-[#E8D7B5] p-7 hover:border-[#C5A15B] hover:shadow-editorial transition-all duration-300"
                    >
                      <div className="w-11 h-11 border border-[#C5A15B]/70 bg-[#FDFBF7] flex items-center justify-center text-[#4A1026] mb-5">
                        <IconComp className="w-5 h-5 text-[#A98748]" />
                      </div>
                      <h3 className="font-display text-2xl text-[#4A1026] font-medium">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#171514]/75 leading-relaxed">
                        {item.description}
                      </p>
                    </RevealBlock>
                  );
                })}
              </div>
            </div>
          </section>
        );

      case 'stats': {
        const statsList = content.stats || [];
        if (!statsList.length) return null;
        return (
          <section
            key="stats"
            className="py-16 lg:py-20 bg-gradient-to-r from-[#F3EBDD] via-[#F8F5EF] to-[#F3EBDD] border-y border-[#C5A15B]/45"
          >
            <div className="editorial-container">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                {statsList.map((stat, idx) => (
                  <RevealBlock key={stat._id || idx} delay={idx * 0.07} className="space-y-2">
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

      case 'testimonials':
        return (
          <section
            id="testimonials"
            key="testimonials"
            className="py-20 lg:py-28 bg-[#F8F5EF]"
          >
            <div className="editorial-container">
              <SectionHeader
                eyebrow={content.testimonialsEyebrow || 'CLIENT REFLECTIONS'}
                title={content.testimonialsHeading || 'Words of Appreciation'}
                subtitle={content.testimonialsSubtitle}
                centered
              />

              {testimonials.length > 0 ? (
                <div className="mt-14 max-w-5xl mx-auto">
                  <Swiper
                    modules={[Autoplay, Pagination]}
                    spaceBetween={24}
                    slidesPerView={1}
                    breakpoints={{ 768: { slidesPerView: 2 } }}
                    autoplay={{ delay: 5000, disableOnInteraction: false }}
                    pagination={{ clickable: true }}
                    className="pb-12"
                  >
                    {testimonials.map((t) => (
                      <SwiperSlide key={t._id} className="h-auto">
                        <div className="luxury-card p-8 h-full flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-1 mb-4">
                              {Array.from({ length: t.rating || 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className="w-4 h-4 fill-[#C5A15B] text-[#C5A15B]"
                                />
                              ))}
                            </div>
                            <p className="font-display text-xl italic text-[#171514] leading-relaxed">
                              “{t.review}”
                            </p>
                          </div>
                          <div className="mt-6 pt-5 border-t border-[#E8D7B5] flex items-center gap-4">
                            {t.customerPhotoUrl && (
                              <SmartImage
                                src={t.customerPhotoUrl}
                                alt={t.customerName}
                                className="w-12 h-12 rounded-full border border-[#C5A15B]"
                                width={150}
                              />
                            )}
                            <div>
                              <p className="text-sm font-semibold text-[#4A1026]">
                                {t.customerName}
                              </p>
                              <p className="text-xs text-[#A98748] uppercase tracking-wider">
                                {t.eventType}
                                {t.eventDate ? ` • ${t.eventDate}` : ''}
                              </p>
                            </div>
                          </div>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              ) : (
                <RevealBlock className="mt-12 max-w-2xl mx-auto bg-[#FDFBF7] border border-[#E8D7B5] p-8 text-center">
                  <p className="font-display text-2xl text-[#4A1026]">
                    Verified Client Stories Coming Soon
                  </p>
                  <p className="mt-2 text-sm text-[#171514]/70">
                    New Hanuman Decorators publishes only authentic reviews submitted by families
                    and event hosts. Verified client stories can be added directly from the Owner
                    Admin CMS.
                  </p>
                </RevealBlock>
              )}
            </div>
          </section>
        );

      case 'enquiry':
        return (
          <section
            id="enquiry"
            key="enquiry"
            className="py-20 lg:py-28 bg-[#F3EBDD]/70 border-t border-[#E8D7B5]"
          >
            <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <SectionHeader
                  eyebrow={content.enquiryEyebrow || 'PRIVATE CONSULTATION'}
                  title={content.enquiryHeading || "Let's Create Something Unforgettable."}
                  subtitle={content.enquirySubtitle}
                />

                <div className="bg-[#4A1026] text-[#F8F5EF] p-7 border border-[#C5A15B]/50 space-y-4">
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
                <EnquiryForm sourcePage="homepage" />
              </div>
            </div>
          </section>
        );

      case 'instagram':
        return (
          <section key="instagram" className="py-20 lg:py-24 bg-[#F8F5EF] border-t border-[#E8D7B5]">
            <div className="editorial-container">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <SectionHeader
                  eyebrow={content.instagramEyebrow || 'SOCIAL JOURNAL'}
                  title={content.instagramHeading || 'Follow Our Creative Journey.'}
                  subtitle={content.instagramSubtitle}
                />
                <a
                  href={settings?.instagramUrl || 'https://instagram.com'}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#4A1026] text-[#E8D7B5] px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#681C35] transition-colors shrink-0"
                >
                  <Instagram className="w-4 h-4 text-[#C5A15B]" />
                  <span>{content.instagramHandle || '@newhanumandecorators'}</span>
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {(content.instagramImages || []).map((img, idx) => (
                  <a
                    key={img._id || idx}
                    href={img.link || settings?.instagramUrl || 'https://instagram.com'}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative aspect-square overflow-hidden border border-[#E8D7B5]"
                  >
                    <SmartImage
                      src={img.url}
                      alt={img.caption || 'New Hanuman Decorators Instagram'}
                      width={500}
                      className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-[#4A1026]/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-3 text-center">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#F8F5EF]">
                        {img.caption || 'View on Instagram'}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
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
    </>
  );
}

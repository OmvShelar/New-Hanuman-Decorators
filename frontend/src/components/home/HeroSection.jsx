import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import { resolveMediaUrl } from '../../utils/media';

export default function HeroSection({ content }) {
  const slides = content?.heroSlides?.length
    ? [...content.heroSlides].sort((a, b) => (a.order || 0) - (b.order || 0))
    : [
        {
          url: '/uploads/seed/hero-royal-mandap.jpg',
          mediaType: 'image',
          caption: 'Royal Mandap & Luxury Floral Architecture',
        },
      ];

  const scrollToNext = () => {
    const el = document.getElementById('after-hero');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-[94vh] min-h-[640px] max-h-[1040px] w-full overflow-hidden bg-[#2A0815]">
      {/* Background Rotating Slider (Images & Videos) */}
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        loop={slides.length > 1}
        pagination={{ clickable: true }}
        className="h-full w-full hero-swiper"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={slide._id || idx} className="relative h-full w-full overflow-hidden">
            {slide.mediaType === 'video' ? (
              <video
                src={resolveMediaUrl(slide.url)}
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={resolveMediaUrl(slide.url)}
                alt={slide.caption || 'New Hanuman Decorators Luxury Event Setup'}
                className="h-full w-full object-cover animate-ken-burns"
              />
            )}
            {/* Sophisticated dark editorial gradient overlay so ivory & gold text pops crisply */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(23,21,20,0.62) 0%, rgba(42,8,21,0.45) 45%, rgba(23,21,20,0.78) 100%)',
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Hero Foreground Content */}
      <div className="absolute inset-0 z-10 flex items-center pointer-events-none">
        <div className="editorial-container w-full pt-16">
          <div className="max-w-3xl pointer-events-auto">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="inline-flex items-center gap-3 mb-5"
            >
              <span className="w-8 h-[1px] bg-[#C5A15B]" />
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#E8D7B5] font-medium">
                {content?.heroEyebrow || 'NEW HANUMAN DECORATORS  •  न्यू हनुमान डेकोरेटर्स'}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-6xl lg:text-7xl font-medium text-[#F8F5EF] leading-[1.06] tracking-tight"
            >
              {content?.heroHeadline || 'Where Celebrations Become Extraordinary.'}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-5 sm:mt-6 text-sm sm:text-lg text-[#E8D7B5]/90 max-w-xl leading-relaxed font-light"
            >
              {content?.heroSubheadline ||
                'We transform spaces into unforgettable experiences through creativity, craftsmanship and extraordinary decoration.'}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4"
            >
              <Link
                to={content?.heroPrimaryCtaLink || '/projects'}
                className="inline-flex items-center gap-2.5 bg-[#C5A15B] text-[#171514] px-7 py-3.5 text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#E8D7B5] transition-all duration-300 shadow-gold"
              >
                <span>{content?.heroPrimaryCtaText || 'Explore Our Work'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={content?.heroSecondaryCtaLink || '#enquiry'}
                className="inline-flex items-center gap-2.5 border border-[#E8D7B5]/70 bg-[#4A1026]/55 backdrop-blur-sm text-[#F8F5EF] px-7 py-3.5 text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#4A1026] hover:border-[#C5A15B] transition-all duration-300"
              >
                <span>{content?.heroSecondaryCtaText || 'Plan Your Event'}</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <button
        type="button"
        onClick={scrollToNext}
        aria-label="Scroll down"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-[#E8D7B5]/80 hover:text-[#C5A15B] transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.28em]">Discover</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4 text-[#C5A15B]" />
        </motion.div>
      </button>
    </section>
  );
}

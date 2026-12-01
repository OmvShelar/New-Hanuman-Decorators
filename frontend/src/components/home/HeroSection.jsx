import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import { resolveMediaUrl } from '../../utils/media';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_HERO_SLIDES = [
  {
    url: '/uploads/real/real-crimson-arch-chandelier-stage.jpg',
    mediaType: 'image',
    caption: 'Crimson Velvet & White Arched Chandelier Stage',
  },
  {
    url: '/uploads/real/real-palace-jali-ivory-stage.jpg',
    mediaType: 'image',
    caption: 'Royal Carved Jali & Ivory Floral Palace Stage',
  },
  {
    url: '/uploads/real/real-night-chandelier-corridor.jpg',
    mediaType: 'image',
    caption: 'Twilight Crystal Chandelier & Ivory Drape Corridor',
  },
  {
    url: '/uploads/real/real-red-rose-gold-arch-stage.jpg',
    mediaType: 'image',
    caption: 'Illuminated Gold Arch & Crimson Rose Stage',
  },
  {
    url: '/uploads/real/real-ivory-arch-lawn-stage.jpg',
    mediaType: 'image',
    caption: 'Ivory Botanical Arch Lawn Reception Stage',
  },
  {
    url: '/uploads/real/real-sparkler-couple-reception-stage.jpg',
    mediaType: 'image',
    caption: 'Grand Sparkler Couple Reception & Chandelier Backdrop',
  },
];

export default function HeroSection({ content, extraPortraits = [] }) {
  const sectionRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const secondaryPortraitRef = useRef(null);
  const swiperRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const rawSlides = content?.heroSlides?.length
    ? [...content.heroSlides].sort((a, b) => (a.order || 0) - (b.order || 0))
    : [];

  const hasCustomUpload = rawSlides.some(
    (s) => s.url && !s.url.startsWith('/uploads/seed/')
  );

  const slides = hasCustomUpload ? rawSlides : DEFAULT_HERO_SLIDES;

  const activeSlide = slides[activeIdx] || slides[0];
  const secondaryImage =
    extraPortraits.find((img) => img.url && img.url !== activeSlide?.url)?.url ||
    slides[(activeIdx + 1) % slides.length]?.url ||
    '/uploads/real/real-crystal-drape-aisle.jpg';

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (reduced || !sectionRef.current || !portraitWrapRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(portraitWrapRef.current, {
        y: -36,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      if (secondaryPortraitRef.current) {
        gsap.to(secondaryPortraitRef.current, {
          y: -64,
          rotateZ: 2,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToNext = () => {
    const el = document.getElementById('after-hero');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] lg:h-[98vh] lg:min-h-[700px] lg:max-h-[1060px] w-full overflow-hidden bg-[#2A0815] flex items-center"
    >
      {/* Background Rotating Slider wrapped in explicit absolute layer so swiper.css position:relative never breaks flex/grid height */}
      <div className="absolute inset-0 z-0 h-full w-full overflow-hidden pointer-events-none">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          autoplay={{ delay: 5500, disableOnInteraction: false }}
          loop={slides.length > 1}
          pagination={{ clickable: true }}
          onSwiper={(sw) => {
            swiperRef.current = sw;
          }}
          onSlideChange={(sw) => setActiveIdx(sw.realIndex)}
          className="h-full w-full hero-swiper pointer-events-auto"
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
                  alt={slide.caption || 'New Hanuman Decorators Event Setup'}
                  className="h-full w-full object-cover animate-ken-burns"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-b from-[#171514]/75 via-[#240713]/72 to-[#171514]/95 lg:bg-[linear-gradient(125deg,rgba(23,21,20,0.84)_0%,rgba(47,8,23,0.68)_48%,rgba(23,21,20,0.84)_100%)]" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Ambient Warm Bokeh Accents */}
      <div className="pointer-events-none absolute top-24 right-1/4 w-96 h-96 rounded-full bg-[#C5A15B]/15 blur-[130px] z-[5]" />
      <div className="pointer-events-none absolute bottom-12 left-10 w-72 h-72 rounded-full bg-[#681C35]/35 blur-[120px] z-[5]" />

      {/* Mobile Story & Framed Stage Hero (< lg) — distinct mobile layout with unobstructed photo showcase */}
      <div className="relative z-10 w-full min-h-[100svh] lg:hidden flex flex-col justify-between pt-20 pb-6 px-4">
        {/* Top Story Progress Bars + Location Pill + Framed Widescreen Photo Card */}
        <div className="space-y-3">
          {slides.length > 1 && (
            <div className="flex items-center gap-1.5">
              {slides.map((s, idx) => (
                <button
                  key={s._id || idx}
                  type="button"
                  onClick={() => swiperRef.current?.slideToLoop(idx)}
                  aria-label={`Jump to slide ${idx + 1}`}
                  className="flex-1 py-1 group"
                >
                  <span
                    className={`block h-[3px] rounded-full transition-all duration-300 ${
                      activeIdx === idx
                        ? 'bg-[#C5A15B] shadow-[0_0_8px_rgba(197,161,91,0.85)]'
                        : idx < activeIdx
                        ? 'bg-[#E8D7B5]/70'
                        : 'bg-white/30 group-hover:bg-white/50'
                    }`}
                  />
                </button>
              ))}
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="glass-pill inline-flex items-center gap-2 px-3 py-1 rounded-full max-w-full"
          >
            <Sparkles className="w-3 h-3 text-[#C5A15B] shrink-0" />
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#E8D7B5] font-medium truncate">
              Kolhapur  •  न्यू हनुमान डेकोरेटर्स
            </span>
          </motion.div>

          {/* Unobstructed Mobile Hero Photo Frame (shows full landscape decor & lightings clearly) */}
          <div className="relative rounded-2xl overflow-hidden border border-[#C5A15B]/50 shadow-[0_18px_45px_rgba(0,0,0,0.45)] bg-[#1A050D]">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <AnimatePresence>
                <motion.div
                  key={activeSlide?.url || activeIdx}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full"
                >
                  {activeSlide?.mediaType === 'video' ? (
                    <video
                      src={resolveMediaUrl(activeSlide.url)}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={resolveMediaUrl(activeSlide?.url)}
                      alt={activeSlide?.caption || 'New Hanuman Decorators Setup'}
                      className="w-full h-full object-cover"
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Soft bottom-only caption overlay so the main setup stays crisp & bright */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#14040A]/90 via-[#14040A]/45 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-3 flex items-end justify-between gap-2">
                <div className="min-w-0 text-left">
                  <p className="text-[9px] uppercase tracking-[0.22em] text-[#C5A15B] font-semibold">
                    0{activeIdx + 1} / 0{slides.length}  •  Featured Work
                  </p>
                  <p className="font-display text-sm sm:text-base text-[#F8F5EF] leading-tight truncate mt-0.5">
                    {activeSlide?.caption || 'Celebration Setup'}
                  </p>
                </div>

                {slides.length > 1 && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => swiperRef.current?.slidePrev()}
                      aria-label="Previous setup"
                      className="glass-pill w-8 h-8 rounded-full flex items-center justify-center text-[#F8F5EF] active:scale-95"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => swiperRef.current?.slideNext()}
                      aria-label="Next setup"
                      className="glass-pill w-8 h-8 rounded-full flex items-center justify-center text-[#F8F5EF] active:scale-95"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Tappable Mini Photo Strip for Mobile */}
          {slides.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {slides.map((slide, idx) => (
                <button
                  key={slide._id || idx}
                  type="button"
                  onClick={() => swiperRef.current?.slideToLoop(idx)}
                  aria-label={`Select hero photo ${idx + 1}: ${slide.caption || ''}`}
                  className={`relative shrink-0 w-14 h-10 rounded-lg overflow-hidden border transition-all ${
                    activeIdx === idx
                      ? 'border-[#C5A15B] ring-1 ring-[#C5A15B]/70 opacity-100 scale-[1.03]'
                      : 'border-white/25 opacity-60'
                  }`}
                >
                  <img
                    src={resolveMediaUrl(slide.url)}
                    alt={slide.caption || `Setup ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Editorial Copy + Thumb-Zone Buttons */}
        <div className="pt-4 space-y-3.5">
          <div className="space-y-1.5 text-left">
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="font-display text-[2rem] sm:text-5xl font-medium text-[#F8F5EF] leading-[1.06] tracking-tight"
            >
              {content?.heroHeadline || 'Graceful Decor & Specialty Lightings.'}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="text-[13px] sm:text-sm text-[#E8D7B5]/90 leading-relaxed font-light line-clamp-2"
            >
              {content?.heroSubheadline ||
                'Known best for building, street & home lightings alongside neat setups for weddings, haldi, simple engagements, and balloon birthdays.'}
            </motion.p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <Link
              to={content?.heroPrimaryCtaLink || '/projects'}
              className="inline-flex items-center justify-center gap-1.5 bg-[#C5A15B] text-[#171514] px-4 py-3.5 rounded-full text-[11px] uppercase tracking-[0.15em] font-semibold shadow-gold"
            >
              <span>{content?.heroPrimaryCtaText || 'See Our Work'}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>

            <a
              href={content?.heroSecondaryCtaLink || '#enquiry'}
              className="glass-pill inline-flex items-center justify-center text-[#F8F5EF] px-4 py-3.5 rounded-full text-[11px] uppercase tracking-[0.15em] font-medium"
            >
              <span>{content?.heroSecondaryCtaText || 'Book With Us'}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Desktop Hero Foreground Content (>= lg — preserved intact) */}
      <div className="relative z-10 w-full hidden lg:block py-24">
        <div className="editorial-container grid grid-cols-12 gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="col-span-7 text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="glass-pill inline-flex items-center gap-3 px-4 py-2 rounded-full mb-6 max-w-full"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C5A15B] shrink-0" />
              <span className="text-xs uppercase tracking-[0.26em] text-[#E8D7B5] font-medium truncate">
                {content?.heroEyebrow || 'NEW HANUMAN DECORATORS  •  KOLHAPUR'}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-6xl xl:text-[4.35rem] font-medium text-[#F8F5EF] leading-[1.06] tracking-tight"
            >
              {content?.heroHeadline || 'Graceful Decor for Every Special Day.'}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-6 text-lg text-[#E8D7B5]/90 max-w-xl leading-relaxed font-light"
            >
              {content?.heroSubheadline ||
                'Simple, neat decoration for weddings, haldi, engagement stages, balloon birthdays, baby showers, and family gatherings.'}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-8 flex items-center gap-4"
            >
              <Link
                to={content?.heroPrimaryCtaLink || '/projects'}
                className="inline-flex items-center justify-center gap-2.5 bg-[#C5A15B] text-[#171514] px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#E8D7B5] transition-all duration-300 shadow-gold"
              >
                <span>{content?.heroPrimaryCtaText || 'See Our Work'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={content?.heroSecondaryCtaLink || '#enquiry'}
                className="glass-pill inline-flex items-center justify-center gap-2.5 text-[#F8F5EF] px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#4A1026]/80 hover:border-[#C5A15B] transition-all duration-300"
              >
                <span>{content?.heroSecondaryCtaText || 'Book With Us'}</span>
              </a>
            </motion.div>

            {/* Glassmorphism Interactive Hero Slide Switcher */}
            {slides.length > 1 && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="mt-9 inline-flex items-center gap-3 glass-burgundy px-4 py-3 rounded-2xl max-w-full"
              >
                <div className="flex items-center gap-2">
                  {slides.map((slide, idx) => (
                    <button
                      key={slide._id || idx}
                      type="button"
                      onClick={() => swiperRef.current?.slideToLoop(idx)}
                      aria-label={`View slide ${idx + 1}: ${slide.caption || ''}`}
                      className={`relative w-12 h-12 rounded-xl overflow-hidden border transition-all duration-300 ${
                        activeIdx === idx
                          ? 'border-[#C5A15B] scale-105 shadow-gold ring-2 ring-[#C5A15B]/40'
                          : 'border-white/20 opacity-60 hover:opacity-100'
                      }`}
                    >
                      {slide.mediaType === 'video' ? (
                        <video
                          src={resolveMediaUrl(slide.url)}
                          muted
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src={resolveMediaUrl(slide.url)}
                          alt={slide.caption || 'Slide thumbnail'}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </button>
                  ))}
                </div>

                <div className="pl-2 border-l border-[#E8D7B5]/20 max-w-[200px] text-left">
                  <p className="text-[9px] uppercase tracking-[0.22em] text-[#C5A15B]">
                    Featured
                  </p>
                  <p className="text-xs text-[#F8F5EF]/90 line-clamp-1 font-medium">
                    {activeSlide?.caption || 'Celebration Setup'}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 pl-1">
                  <button
                    type="button"
                    onClick={() => swiperRef.current?.slidePrev()}
                    aria-label="Previous hero slide"
                    className="w-8 h-8 rounded-full border border-[#E8D7B5]/30 flex items-center justify-center text-[#E8D7B5] hover:bg-[#C5A15B] hover:text-[#171514] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => swiperRef.current?.slideNext()}
                    aria-label="Next hero slide"
                    className="w-8 h-8 rounded-full border border-[#E8D7B5]/30 flex items-center justify-center text-[#E8D7B5] hover:bg-[#C5A15B] hover:text-[#171514] transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Right Column: Perfect Layered Glassmorphism Portrait */}
          <div className="col-span-5 relative">
            <div
              ref={portraitWrapRef}
              className="relative mx-auto max-w-[400px] xl:max-w-[430px]"
            >
              {/* Outer Gold Ornamental Halo */}
              <div className="absolute -inset-3 rounded-t-[200px] rounded-b-3xl border border-[#C5A15B]/40 pointer-events-none" />

              {/* Frosted Glass Master Portrait Frame */}
              <div className="glass-burgundy p-3 rounded-t-[190px] rounded-b-3xl relative">
                <div className="relative aspect-[3/4] rounded-t-[178px] rounded-b-2xl overflow-hidden border border-[#E8D7B5]/25">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSlide?.url || activeIdx}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full h-full"
                    >
                      {activeSlide?.mediaType === 'video' ? (
                        <video
                          src={resolveMediaUrl(activeSlide.url)}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src={resolveMediaUrl(activeSlide?.url)}
                          alt={activeSlide?.caption || 'New Hanuman Decorators'}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171514]/75 via-transparent to-transparent" />

                  {/* Bottom Frosted Caption inside Arch Portrait */}
                  <div className="glass-pill absolute bottom-4 left-4 right-4 px-4 py-3 rounded-xl">
                    <p className="text-[9px] uppercase tracking-[0.22em] text-[#C5A15B] font-semibold">
                      Featured Setup • 0{activeIdx + 1}
                    </p>
                    <p className="font-display text-lg text-[#F8F5EF] leading-tight line-clamp-1 mt-0.5">
                      {activeSlide?.caption || 'Wedding Stage Setup'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Overlapping Secondary Floating Portrait */}
              <div
                ref={secondaryPortraitRef}
                className="glass-burgundy p-2 rounded-2xl w-40 xl:w-44 absolute -bottom-8 -left-10 shadow-2xl -rotate-3"
              >
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-[#C5A15B]/45">
                  <img
                    src={resolveMediaUrl(secondaryImage)}
                    alt="Close-Up Highlight"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171514]/70 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 right-2.5 text-[9px] uppercase tracking-[0.18em] text-[#E8D7B5] font-medium">
                    Closer Look
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Glass Scroll Indicator */}
      <button
        type="button"
        onClick={scrollToNext}
        aria-label="Scroll down"
        className="glass-pill hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-full items-center gap-2 text-[#E8D7B5]/90 hover:text-[#C5A15B] transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.26em]">Discover</span>
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-3.5 h-3.5 text-[#C5A15B]" />
        </motion.div>
      </button>
    </section>
  );
}

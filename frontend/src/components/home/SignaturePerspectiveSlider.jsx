import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Navigation, Pagination } from 'swiper/modules';
import { ChevronLeft, ChevronRight, Sparkles, Expand } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import SmartImage from '../common/SmartImage';
import SectionHeader from './SectionHeader';

export default function SignaturePerspectiveSlider({ images = [], onSelectImage }) {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  if (!images.length) return null;

  return (
    <section className="relative py-14 sm:py-20 lg:py-28 bg-[#2A0815] text-[#F8F5EF] overflow-hidden border-y border-[#C5A15B]/35">
      {/* Subtle Blurred Background Artwork & Warm Bokeh Orbs for True Glassmorphism */}
      <div className="pointer-events-none absolute inset-0 opacity-25">
        <SmartImage
          src={images[0]?.url || '/uploads/real/real-crimson-arch-chandelier-stage.jpg'}
          alt=""
          className="w-full h-full blur-2xl scale-110"
          width={600}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#171514]/75 via-[#2A0815]/80 to-[#171514]/85" />
      <div className="pointer-events-none absolute -top-24 right-16 w-80 h-80 rounded-full bg-[#C5A15B]/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-24 left-12 w-96 h-96 rounded-full bg-[#D9A7A5]/15 blur-[130px]" />

      <div className="editorial-container relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-12">
          <SectionHeader
            eyebrow="CLOSE-UP HIGHLIGHTS"
            title="Popular Setups Up Close"
            subtitle="Swipe through our favourite wedding stages, birthday balloon backdrops, haldi corners, and evening lighting setups."
            light
          />

          {/* Glassmorphism Slider Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              ref={prevRef}
              type="button"
              aria-label="Previous spotlight"
              className="glass-pill w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[#E8D7B5] hover:bg-[#C5A15B] hover:text-[#171514] transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              ref={nextRef}
              type="button"
              aria-label="Next spotlight"
              className="glass-pill w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[#E8D7B5] hover:bg-[#C5A15B] hover:text-[#171514] transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <Swiper
          modules={[Autoplay, EffectCoverflow, Navigation, Pagination]}
          effect="coverflow"
          grabCursor
          centeredSlides
          loop={images.length > 3}
          slidesPerView={1.15}
          breakpoints={{
            640: { slidesPerView: 1.8 },
            1024: { slidesPerView: 2.6 },
            1280: { slidesPerView: 3 },
          }}
          coverflowEffect={{
            rotate: 18,
            stretch: 0,
            depth: 130,
            modifier: 1,
            slideShadows: true,
          }}
          autoplay={{ delay: 3800, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          className="pb-12 sm:pb-14 !overflow-visible"
        >
          {images.map((item, idx) => (
            <SwiperSlide key={`${item.url}-${idx}`}>
              {({ isActive }) => (
                <div
                  onClick={() => onSelectImage?.(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectImage?.(idx);
                    }
                  }}
                  className={`group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer border transition-all duration-500 ${
                    isActive
                      ? 'border-[#C5A15B] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.65)] scale-[1.01]'
                      : 'border-[#E8D7B5]/25 opacity-80 hover:opacity-100'
                  }`}
                >
                  <SmartImage
                    src={item.url}
                    alt={item.title || item.caption || 'Celebration Decor'}
                    width={900}
                    className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171514]/88 via-[#171514]/20 to-transparent" />

                  <span className="glass-pill absolute top-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center text-[#E8D7B5] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Expand className="w-4 h-4" />
                  </span>

                  <div className="glass-burgundy absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 p-3.5 sm:p-5 rounded-xl">
                    <div className="flex items-center gap-2 text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#C5A15B] font-semibold">
                      <Sparkles className="w-3 h-3 shrink-0" />
                      <span className="truncate">{item.category || 'Signature Design'}</span>
                    </div>
                    <h3 className="font-display text-lg sm:text-2xl text-[#F8F5EF] mt-1 leading-tight line-clamp-1">
                      {item.title || item.caption}
                    </h3>
                    {item.description && (
                      <p className="text-[11px] sm:text-xs text-[#E8D7B5]/80 mt-1 line-clamp-2">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

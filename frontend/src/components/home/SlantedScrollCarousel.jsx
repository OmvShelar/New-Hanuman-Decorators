import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Expand, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SmartImage from '../common/SmartImage';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export default function SlantedScrollCarousel({ images = [], onSelectImage }) {
  const sectionRef = useRef(null);
  const ribbonWrapRef = useRef(null);
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (reduced || !sectionRef.current || !row1Ref.current || !row2Ref.current) return undefined;

    const ctx = gsap.context(() => {
      // Counter-scrolling horizontal tracks driven by vertical scroll
      gsap.fromTo(
        row1Ref.current,
        { xPercent: 2 },
        {
          xPercent: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.65,
          },
        }
      );

      gsap.fromTo(
        row2Ref.current,
        { xPercent: -22 },
        {
          xPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.65,
          },
        }
      );

      // Scroll-velocity dynamic slant / skew reaction on cards
      const cards = gsap.utils.toArray('.slanted-carousel-card');
      const setSkew = cards.map((el) => gsap.quickTo(el, 'skewX', { duration: 0.45, ease: 'power3.out' }));
      const setTilt = gsap.quickTo(ribbonWrapRef.current, 'rotateZ', {
        duration: 0.6,
        ease: 'power2.out',
      });

      let resetTimeout;
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const skew = gsap.utils.clamp(-5.5, 5.5, velocity / 340);
          const ribbonTilt = gsap.utils.clamp(-3.8, -0.8, -2.2 + velocity / 1800);

          setSkew.forEach((fn, idx) => fn(idx % 2 === 0 ? skew : -skew * 0.75));
          setTilt(ribbonTilt);

          clearTimeout(resetTimeout);
          resetTimeout = setTimeout(() => {
            setSkew.forEach((fn) => fn(0));
            setTilt(-2.2);
          }, 140);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [images.length]);

  if (!images.length) return null;

  // Ensure enough items for smooth wide tracks
  const doubled = images.length < 8 ? [...images, ...images] : images;
  const midpoint = Math.ceil(doubled.length / 2);
  const topRow = [...doubled.slice(0, midpoint), ...doubled.slice(0, 4)];
  const bottomRow = [...doubled.slice(midpoint), ...doubled.slice(midpoint, midpoint + 4)];

  return (
    <section
      ref={sectionRef}
      className="relative py-14 sm:py-20 lg:py-28 bg-[#F3EBDD] overflow-hidden border-y border-[#C5A15B]/35"
    >
      {/* Ambient Bokeh Glow Orbs behind glass cards */}
      <div className="pointer-events-none absolute -top-24 left-10 w-80 h-80 rounded-full bg-[#C5A15B]/25 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-0 right-10 w-96 h-96 rounded-full bg-[#681C35]/20 blur-[130px]" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[34rem] h-[34rem] rounded-full bg-[#D9A7A5]/25 blur-[140px]" />

      <div className="editorial-container relative z-10 mb-10 sm:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6">
        <SectionHeader
          eyebrow="PHOTO HIGHLIGHTS"
          title="Real Setups Across Every Occasion"
          subtitle="Scroll through wedding stages, balloon birthdays, bright yellow haldi backdrops, and welcoming entrance aisles."
        />

        <Link
          to="/gallery"
          className="glass-pill-light self-start md:self-auto inline-flex items-center gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 text-xs uppercase tracking-[0.2em] font-semibold text-[#4A1026] hover:bg-[#4A1026] hover:text-[#F8F5EF] transition-all duration-300 shrink-0 rounded-full"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#C5A15B]" />
          <span>View All Photos</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Slanted Scroll-Driven Ribbon */}
      <div
        ref={ribbonWrapRef}
        className="relative z-10 -mx-8 sm:-mx-12 py-4 sm:py-6 will-change-transform"
        style={{ transform: 'rotate(-2.2deg)' }}
      >
        {/* Track 1: Moves Left on Scroll */}
        <div ref={row1Ref} className="flex gap-3.5 sm:gap-7 px-4 sm:px-6 will-change-transform">
          {topRow.map((item, idx) => {
            const globalIdx = images.findIndex((x) => x.url === item.url);
            return (
              <button
                key={`row1-${idx}-${item.url}`}
                type="button"
                onClick={() => onSelectImage?.(globalIdx >= 0 ? globalIdx : 0)}
                className="slanted-carousel-card group relative shrink-0 w-[185px] sm:w-[270px] lg:w-[325px] aspect-[3/4] overflow-hidden rounded-2xl border border-[#C5A15B]/45 shadow-editorial text-left focus:outline-none focus:ring-2 focus:ring-[#C5A15B]"
              >
                <SmartImage
                  src={item.url}
                  alt={item.title || item.caption || 'Event Decoration'}
                  width={750}
                  className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171514]/80 via-[#171514]/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                {/* Top Glass Expand Icon */}
                <span className="glass-pill absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-[#F8F5EF] opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                  <Expand className="w-3.5 h-3.5 text-[#E8D7B5]" />
                </span>

                {/* Bottom Glassmorphism Label */}
                <div className="glass-burgundy absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3.5 sm:left-3.5 sm:right-3.5 p-2.5 sm:p-3.5 rounded-xl transition-transform duration-500 group-hover:-translate-y-1">
                  <span className="block text-[8px] sm:text-[9px] uppercase tracking-[0.2em] text-[#C5A15B] font-semibold">
                    {item.category || 'Decor'}
                  </span>
                  <p className="font-display text-sm sm:text-xl text-[#F8F5EF] leading-snug line-clamp-1 mt-0.5">
                    {item.title || item.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Track 2: Moves Right on Scroll */}
        <div ref={row2Ref} className="flex gap-3.5 sm:gap-7 px-4 sm:px-6 mt-4 sm:mt-8 will-change-transform">
          {bottomRow.map((item, idx) => {
            const globalIdx = images.findIndex((x) => x.url === item.url);
            return (
              <button
                key={`row2-${idx}-${item.url}`}
                type="button"
                onClick={() => onSelectImage?.(globalIdx >= 0 ? globalIdx : 0)}
                className="slanted-carousel-card group relative shrink-0 w-[200px] sm:w-[300px] lg:w-[355px] aspect-[4/5] overflow-hidden rounded-2xl border border-[#C5A15B]/45 shadow-editorial text-left focus:outline-none focus:ring-2 focus:ring-[#C5A15B]"
              >
                <SmartImage
                  src={item.url}
                  alt={item.title || item.caption || 'Event Decoration'}
                  width={750}
                  className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171514]/80 via-[#171514]/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                <span className="glass-pill absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-[#F8F5EF] opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                  <Expand className="w-3.5 h-3.5 text-[#E8D7B5]" />
                </span>

                <div className="glass-burgundy absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3.5 sm:left-3.5 sm:right-3.5 p-2.5 sm:p-3.5 rounded-xl transition-transform duration-500 group-hover:-translate-y-1">
                  <span className="block text-[8px] sm:text-[9px] uppercase tracking-[0.2em] text-[#C5A15B] font-semibold">
                    {item.category || 'Setup'}
                  </span>
                  <p className="font-display text-sm sm:text-xl text-[#F8F5EF] leading-snug line-clamp-1 mt-0.5">
                    {item.title || item.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

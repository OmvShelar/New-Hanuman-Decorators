import { motion } from 'framer-motion';
import { GoldRule } from '../animations/ScrollPrimitives';
import { resolveMediaUrl } from '../../utils/media';

export default function PageBanner({ eyebrow, title, subtitle, imageUrl }) {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 bg-[#F3EBDD] border-b border-[#C5A15B]/45 overflow-hidden">
      {imageUrl && (
        <div className="absolute inset-0 opacity-[0.16] pointer-events-none">
          <img
            src={resolveMediaUrl(imageUrl, 1400)}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F8F5EF]/50 via-[#F3EBDD]/40 to-[#F8F5EF]/80" />
      <div className="pointer-events-none absolute -top-20 left-1/4 w-96 h-96 rounded-full bg-[#C5A15B]/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-20 right-1/4 w-80 h-80 rounded-full bg-[#681C35]/12 blur-[120px]" />

      <div className="editorial-container relative z-10 text-center max-w-3xl mx-auto">
        {eyebrow && (
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-pill-light inline-block px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.26em] text-[#A98748] font-semibold mb-4"
          >
            {eyebrow}
          </motion.span>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.7 }}
          className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#4A1026] leading-[1.08]"
        >
          {title}
        </motion.h1>
        <GoldRule centered className="w-28 mt-6 mb-5" />
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.7 }}
            className="text-sm sm:text-base text-[#171514]/80 leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}

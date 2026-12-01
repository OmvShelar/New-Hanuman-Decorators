import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { publicApi } from '../services/api';
import { EVENT_CATEGORIES } from '../data/localStore';
import SEOHead from '../components/common/SEOHead';
import PageBanner from '../components/common/PageBanner';
import SmartImage from '../components/common/SmartImage';
import Lightbox from '../components/common/Lightbox';

export default function GalleryPage() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  useEffect(() => {
    publicApi
      .getGallery()
      .then((res) => setImages(res.images || []))
      .catch(() => setImages([]))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const present = new Set(images.map((i) => i.category).filter(Boolean));
    const ordered = EVENT_CATEGORIES.filter((c) => present.has(c));
    const extras = Array.from(present).filter((c) => !EVENT_CATEGORIES.includes(c));
    return ['All', ...ordered, ...extras];
  }, [images]);

  const filtered = useMemo(() => {
    if (category === 'All') return images;
    return images.filter((i) => i.category === category);
  }, [images, category]);

  return (
    <>
      <SEOHead pageKey="gallery" canonicalPath="/gallery" />
      <PageBanner
        eyebrow="VISUAL ARCHIVE"
        title="The Decoration Gallery"
        subtitle="A curated photography collection across Weddings, Engagements, Birthdays, Baby Showers, Corporate Parties, and VIP Events."
        imageUrl="/uploads/real/real-night-chandelier-corridor.jpg"
      />

      <section className="relative py-16 lg:py-24 bg-[#F8F5EF] overflow-hidden">
        <div className="pointer-events-none absolute top-24 right-10 w-96 h-96 rounded-full bg-[#C5A15B]/16 blur-[130px]" />

        <div className="editorial-container relative z-10">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.18em] transition-all duration-300 ${
                  category === cat
                    ? 'bg-[#4A1026] text-[#E8D7B5] border border-[#4A1026] shadow-editorial'
                    : 'glass-pill-light text-[#4A1026] hover:border-[#4A1026]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="h-72 rounded-2xl bg-[#EFE6D5] animate-pulse break-inside-avoid" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="glass-ivory rounded-2xl text-center py-16">
              <p className="font-display text-2xl text-[#4A1026]">No gallery photographs yet.</p>
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {filtered.map((img, idx) => (
                <motion.div
                  layout
                  key={img._id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  onClick={() => setLightboxIdx(idx)}
                  className="group relative break-inside-avoid cursor-pointer overflow-hidden rounded-2xl border border-[#C5A15B]/40 bg-[#FDFBF7] shadow-sm hover:shadow-editorial transition-shadow"
                >
                  <SmartImage
                    src={img.imageUrl}
                    alt={img.title}
                    width={900}
                    className={`w-full transition-transform duration-700 group-hover:scale-105 ${
                      img.aspectRatio === 'portrait' ? 'aspect-[3/4]' : 'aspect-[16/11]'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171514]/82 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                    <div className="glass-pill self-end w-9 h-9 rounded-full flex items-center justify-center text-[#E8D7B5]">
                      <Expand className="w-4 h-4" />
                    </div>
                    <div className="glass-burgundy p-4 rounded-xl">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-[#C5A15B]">
                        {img.category}
                      </span>
                      <h3 className="font-display text-xl text-[#F8F5EF]">{img.title}</h3>
                      {img.description && (
                        <p className="text-xs text-[#E8D7B5]/80 mt-0.5 line-clamp-2">
                          {img.description}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Lightbox
        images={filtered}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(-1)}
        onNavigate={setLightboxIdx}
      />
    </>
  );
}

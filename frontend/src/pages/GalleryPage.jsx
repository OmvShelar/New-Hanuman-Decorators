import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { publicApi } from '../services/api';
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
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const cats = new Set(images.map((i) => i.category).filter(Boolean));
    return ['All', ...Array.from(cats)];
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
        subtitle="A curated photography collection of royal mandaps, floral welcome portals, illuminated aisles and celebration stages."
        imageUrl="/uploads/seed/chandelier-lighting-aisle.jpg"
      />

      <section className="py-16 lg:py-24 bg-[#F8F5EF]">
        <div className="editorial-container">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-5 py-2.5 text-xs uppercase tracking-[0.18em] border transition-colors ${
                  category === cat
                    ? 'bg-[#4A1026] text-[#E8D7B5] border-[#4A1026]'
                    : 'bg-[#FDFBF7] text-[#4A1026] border-[#E8D7B5] hover:border-[#C5A15B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="h-72 bg-[#EFE6D5] animate-pulse break-inside-avoid" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 border border-[#E8D7B5] bg-[#FDFBF7]">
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
                  className="group relative break-inside-avoid cursor-pointer overflow-hidden border border-[#E8D7B5] bg-[#FDFBF7]"
                >
                  <SmartImage
                    src={img.imageUrl}
                    alt={img.title}
                    width={900}
                    className={`w-full transition-transform duration-700 group-hover:scale-105 ${
                      img.aspectRatio === 'portrait' ? 'aspect-[3/4]' : 'aspect-[16/11]'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171514]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                    <div className="self-end w-9 h-9 bg-[#4A1026]/85 border border-[#C5A15B] flex items-center justify-center text-[#E8D7B5]">
                      <Expand className="w-4 h-4" />
                    </div>
                    <div>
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

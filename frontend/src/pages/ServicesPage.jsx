import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { publicApi } from '../services/api';
import SEOHead from '../components/common/SEOHead';
import PageBanner from '../components/common/PageBanner';
import SmartImage from '../components/common/SmartImage';
import { RevealBlock } from '../components/animations/ScrollPrimitives';

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    publicApi
      .getServices()
      .then((res) => setServices(res.services || []))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const cats = new Set(services.map((s) => s.category).filter(Boolean));
    return ['All', ...Array.from(cats)];
  }, [services]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return services;
    return services.filter((s) => s.category === selectedCategory);
  }, [services, selectedCategory]);

  return (
    <>
      <SEOHead pageKey="services" canonicalPath="/services" />
      <PageBanner
        eyebrow="BESPOKE DECORATION SERVICES"
        title="Crafted for Every Ritual & Celebration"
        subtitle="Explore our complete suite of wedding mandaps, floral stages, lighting architecture, festival installations and corporate event styling."
        imageUrl="/uploads/seed/floral-entrance-arch.jpg"
      />

      <section className="py-16 lg:py-24 bg-[#F8F5EF]">
        <div className="editorial-container">
          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 text-xs uppercase tracking-[0.18em] border transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#4A1026] text-[#E8D7B5] border-[#4A1026]'
                    : 'bg-[#FDFBF7] text-[#4A1026] border-[#E8D7B5] hover:border-[#C5A15B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-96 bg-[#EFE6D5] animate-pulse border border-[#E8D7B5]" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 border border-[#E8D7B5] bg-[#FDFBF7]">
              <p className="font-display text-2xl text-[#4A1026]">No services found in this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((srv, idx) => (
                <RevealBlock key={srv._id} delay={(idx % 3) * 0.06}>
                  <Link
                    to={`/services/${srv.slug}`}
                    className="group luxury-card h-full flex flex-col"
                  >
                    <div className="relative aspect-[16/11] overflow-hidden">
                      <SmartImage
                        src={srv.coverImageUrl}
                        alt={srv.title}
                        width={750}
                        className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 bg-[#F8F5EF]/95 px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-semibold text-[#4A1026] border border-[#C5A15B]/60">
                        {srv.category}
                      </span>
                    </div>
                    <div className="p-7 flex-1 flex flex-col justify-between">
                      <div>
                        <h2 className="font-display text-2xl text-[#4A1026] group-hover:text-[#681C35]">
                          {srv.title}
                        </h2>
                        <p className="mt-2.5 text-sm text-[#171514]/75 leading-relaxed">
                          {srv.shortDescription}
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-[#E8D7B5] flex items-center justify-between text-xs uppercase tracking-[0.2em] font-semibold text-[#4A1026]">
                        <span>View Details</span>
                        <ArrowRight className="w-4 h-4 text-[#C5A15B] transition-transform group-hover:translate-x-1.5" />
                      </div>
                    </div>
                  </Link>
                </RevealBlock>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { publicApi } from '../services/api';
import { EVENT_CATEGORIES } from '../data/localStore';
import SEOHead from '../components/common/SEOHead';
import PageBanner from '../components/common/PageBanner';
import SmartImage from '../components/common/SmartImage';
import { StaggerRevealGrid } from '../components/animations/ScrollPrimitives';

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    publicApi
      .getServices()
      .then((res) => setServices(res.services || []))
      .catch(() => setServices([]))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const present = new Set(services.map((s) => s.category).filter(Boolean));
    const ordered = EVENT_CATEGORIES.filter((c) => present.has(c));
    const extras = Array.from(present).filter((c) => !EVENT_CATEGORIES.includes(c));
    return ['All', ...ordered, ...extras];
  }, [services]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return services;
    return services.filter((s) => s.category === selectedCategory);
  }, [services, selectedCategory]);

  return (
    <>
      <SEOHead pageKey="services" canonicalPath="/services" />
      <PageBanner
        eyebrow="OUR SERVICES"
        title="Decoration Services"
        subtitle="Simple, neat setups for Weddings, Engagements, Balloon Birthdays, Yellow Haldi, Baby Showers, Corporate Meets, and Festival Pandals."
        imageUrl="/uploads/real/real-crystal-drape-aisle.jpg"
      />

      <section className="relative py-16 lg:py-24 bg-[#F8F5EF] overflow-hidden">
        <div className="pointer-events-none absolute top-20 right-10 w-96 h-96 rounded-full bg-[#C5A15B]/18 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-10 left-10 w-80 h-80 rounded-full bg-[#681C35]/12 blur-[120px]" />

        <div className="editorial-container relative z-10">
          {/* Category Filters */}
          <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0 sm:justify-center gap-2.5 mb-10 sm:mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 whitespace-nowrap px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.18em] transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'bg-[#4A1026] text-[#E8D7B5] border border-[#4A1026] shadow-editorial'
                    : 'glass-pill-light text-[#4A1026] hover:border-[#4A1026]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-96 rounded-2xl bg-[#EFE6D5] animate-pulse border border-[#E8D7B5]" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="glass-ivory rounded-2xl text-center py-16 px-6">
              <p className="font-display text-2xl text-[#4A1026]">No services found in this category.</p>
            </div>
          ) : (
            <StaggerRevealGrid
              key={selectedCategory}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
            >
              {filtered.map((srv) => (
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
                      <span className="glass-pill-light absolute top-3.5 left-3.5 px-3.5 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold text-[#4A1026]">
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
                      <div className="mt-6 pt-4 border-t border-[#C5A15B]/30 flex items-center justify-between text-xs uppercase tracking-[0.2em] font-semibold text-[#4A1026]">
                        <span>View Details</span>
                        <ArrowRight className="w-4 h-4 text-[#C5A15B] transition-transform group-hover:translate-x-1.5" />
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </StaggerRevealGrid>
          )}
        </div>
      </section>
    </>
  );
}

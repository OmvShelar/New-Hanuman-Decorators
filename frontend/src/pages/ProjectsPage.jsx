import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { publicApi } from '../services/api';
import SEOHead from '../components/common/SEOHead';
import PageBanner from '../components/common/PageBanner';
import SmartImage from '../components/common/SmartImage';

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');

  useEffect(() => {
    publicApi
      .getProjects()
      .then((res) => setProjects(res.projects || []))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const cats = new Set(projects.map((p) => p.category).filter(Boolean));
    return ['All', ...Array.from(cats)];
  }, [projects]);

  const filtered = useMemo(() => {
    if (category === 'All') return projects;
    return projects.filter((p) => p.category === category);
  }, [projects, category]);

  return (
    <>
      <SEOHead pageKey="projects" canonicalPath="/projects" />
      <PageBanner
        eyebrow="PORTFOLIO ARCHIVE"
        title="Our Signature Work"
        subtitle="Curated wedding mandaps, reception stages, sunlit courtyard rituals and architectural gala environments."
        imageUrl="/uploads/seed/reception-stage-gold.jpg"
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-80 bg-[#EFE6D5] animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-7">
              {filtered.map((project) => {
                const span =
                  project.layoutSize === 'wide'
                    ? 'md:col-span-8 aspect-[16/9]'
                    : project.layoutSize === 'portrait'
                    ? 'md:col-span-4 aspect-[4/5] md:aspect-auto md:min-h-[380px]'
                    : 'md:col-span-6 aspect-[16/10]';
                return (
                  <motion.div
                    layout
                    key={project._id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={`group relative overflow-hidden border border-[#E8D7B5] bg-[#171514] ${span}`}
                  >
                    <Link to={`/projects/${project.slug}`} className="block w-full h-full">
                      <SmartImage
                        src={project.coverImageUrl}
                        alt={project.title}
                        width={1000}
                        className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#171514]/88 via-[#171514]/25 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex items-end justify-between gap-4">
                        <div>
                          <span className="text-[10px] uppercase tracking-[0.24em] text-[#C5A15B]">
                            {project.category}
                          </span>
                          <h2 className="font-display text-2xl sm:text-3xl text-[#F8F5EF] mt-1">
                            {project.title}
                          </h2>
                          <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#E8D7B5]/85">
                            <MapPin className="w-3.5 h-3.5 text-[#C5A15B]" />
                            <span>{project.location}</span>
                          </p>
                        </div>
                        <span className="w-10 h-10 border border-[#C5A15B]/70 flex items-center justify-center text-[#E8D7B5] group-hover:bg-[#C5A15B] group-hover:text-[#171514] transition-colors shrink-0">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

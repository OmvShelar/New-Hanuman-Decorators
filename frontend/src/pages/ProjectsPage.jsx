import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { publicApi } from '../services/api';
import { EVENT_CATEGORIES } from '../data/localStore';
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
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const present = new Set(projects.map((p) => p.category).filter(Boolean));
    const ordered = EVENT_CATEGORIES.filter((c) => present.has(c));
    const extras = Array.from(present).filter((c) => !EVENT_CATEGORIES.includes(c));
    return ['All', ...ordered, ...extras];
  }, [projects]);

  const filtered = useMemo(() => {
    if (category === 'All') return projects;
    return projects.filter((p) => p.category === category);
  }, [projects, category]);

  return (
    <>
      <SEOHead pageKey="projects" canonicalPath="/projects" />
      <PageBanner
        eyebrow="OUR WORK"
        title="Celebration Setups"
        subtitle="Real stages, balloon birthday backdrops, yellow haldi corners, simple engagement sofas, and seating setups from our events."
        imageUrl="/uploads/real/real-crimson-arch-chandelier-stage.jpg"
      />

      <section className="relative py-16 lg:py-24 bg-[#F8F5EF] overflow-hidden">
        <div className="pointer-events-none absolute top-20 left-10 w-96 h-96 rounded-full bg-[#C5A15B]/18 blur-[130px]" />

        <div className="editorial-container relative z-10">
          <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0 sm:justify-center gap-2.5 mb-10 sm:mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 whitespace-nowrap px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.18em] transition-all duration-300 ${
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-80 rounded-2xl bg-[#EFE6D5] animate-pulse" />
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
                    className={`group relative overflow-hidden rounded-2xl border border-[#C5A15B]/45 bg-[#171514] shadow-editorial ${span}`}
                  >
                    <Link to={`/projects/${project.slug}`} className="block w-full h-full">
                      <SmartImage
                        src={project.coverImageUrl}
                        alt={project.title}
                        width={1000}
                        className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#171514]/82 via-[#171514]/20 to-transparent" />
                      <div className="glass-burgundy absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 p-5 rounded-xl flex items-end justify-between gap-4 transition-transform duration-500 group-hover:-translate-y-1">
                        <div>
                          <span className="text-[10px] uppercase tracking-[0.24em] text-[#C5A15B]">
                            {project.category}
                          </span>
                          <h2 className="font-display text-2xl sm:text-3xl text-[#F8F5EF] mt-1 leading-tight">
                            {project.title}
                          </h2>
                          <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#E8D7B5]/85">
                            <MapPin className="w-3.5 h-3.5 text-[#C5A15B]" />
                            <span>{project.location}</span>
                          </p>
                        </div>
                        <span className="glass-pill w-10 h-10 rounded-full flex items-center justify-center text-[#E8D7B5] group-hover:bg-[#C5A15B] group-hover:text-[#171514] transition-colors shrink-0">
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

import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, MessageCircle } from 'lucide-react';
import { publicApi } from '../services/api';
import { useSite } from '../context/SiteContext';
import SEOHead from '../components/common/SEOHead';
import SmartImage from '../components/common/SmartImage';
import Lightbox from '../components/common/Lightbox';
import { buildWhatsAppUrl } from '../utils/media';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const { settings } = useSite();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  useEffect(() => {
    setLoading(true);
    publicApi
      .getProjectBySlug(slug)
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F5EF] flex items-center justify-center pt-24">
        <div className="w-10 h-10 border-2 border-[#C5A15B] border-t-[#4A1026] rounded-full animate-spin" />
      </div>
    );
  }

  if (!data?.project) {
    return (
      <div className="min-h-screen bg-[#F8F5EF] flex flex-col items-center justify-center pt-24 px-6 text-center">
        <h1 className="font-display text-4xl text-[#4A1026]">Project Not Found</h1>
        <Link
          to="/projects"
          className="mt-6 px-6 py-3 bg-[#4A1026] text-[#E8D7B5] text-xs uppercase tracking-[0.2em]"
        >
          Back to Our Work
        </Link>
      </div>
    );
  }

  const { project, related = [] } = data;
  const gallery = [
    ...(project.coverImageUrl ? [{ url: project.coverImageUrl, caption: project.title }] : []),
    ...(project.images || []).filter((img) => img.url !== project.coverImageUrl),
  ];

  const whatsappHref = buildWhatsAppUrl(
    settings?.whatsappNumber,
    `Hello New Hanuman Decorators, I loved your "${project.title}" project (${project.category}). I would like to plan something similar.`
  );

  return (
    <>
      <SEOHead
        pageKey="projects"
        title={`${project.title} | New Hanuman Decorators`}
        description={project.shortDescription || project.description}
        image={project.coverImageUrl}
        canonicalPath={`/projects/${project.slug}`}
      />

      <section className="pt-28 pb-16 lg:pt-36 lg:pb-24 bg-[#F8F5EF]">
        <div className="editorial-container">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#681C35] hover:text-[#4A1026] mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Our Work</span>
          </Link>

          <div className="max-w-3xl mb-10">
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#A98748] font-semibold">
              {project.category}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#4A1026] mt-2 leading-[1.08]">
              {project.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.18em] text-[#681C35]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#C5A15B]" />
                {project.location}
              </span>
              {project.eventDate && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#C5A15B]" />
                  {project.eventDate}
                </span>
              )}
            </div>
            <p className="mt-6 text-base text-[#171514]/80 leading-relaxed whitespace-pre-line">
              {project.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="bg-[#4A1026] text-[#F8F5EF] px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#681C35] transition-colors"
              >
                Plan a Similar Event
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#C5A15B] text-[#4A1026] px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#E8D7B5]/40 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Discuss on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Multi-photo Project Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {gallery.map((img, idx) => (
              <div
                key={idx}
                onClick={() => setLightboxIdx(idx)}
                className={`group cursor-pointer overflow-hidden border border-[#E8D7B5] shadow-editorial ${
                  idx === 0 ? 'md:col-span-2 aspect-[16/9]' : 'aspect-[16/10]'
                }`}
              >
                <SmartImage
                  src={img.url}
                  alt={img.caption || project.title}
                  width={1400}
                  eager={idx === 0}
                  className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-16 lg:py-20 bg-[#F3EBDD]/65 border-t border-[#E8D7B5]">
          <div className="editorial-container">
            <h2 className="font-display text-3xl text-[#4A1026] mb-8">Related Celebrations</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {related.map((item) => (
                <Link key={item._id} to={`/projects/${item.slug}`} className="group luxury-card">
                  <div className="aspect-[16/10] overflow-hidden">
                    <SmartImage
                      src={item.coverImageUrl}
                      alt={item.title}
                      width={600}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#A98748]">
                      {item.category}
                    </span>
                    <h3 className="font-display text-2xl text-[#4A1026] mt-1">{item.title}</h3>
                    <p className="text-xs text-[#681C35] mt-1">{item.location}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Lightbox
        images={gallery}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(-1)}
        onNavigate={setLightboxIdx}
      />
    </>
  );
}

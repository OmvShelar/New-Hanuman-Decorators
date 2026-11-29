import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, MessageCircle } from 'lucide-react';
import { publicApi } from '../services/api';
import { useSite } from '../context/SiteContext';
import SEOHead from '../components/common/SEOHead';
import SmartImage from '../components/common/SmartImage';
import Lightbox from '../components/common/Lightbox';
import EnquiryForm from '../components/common/EnquiryForm';
import { buildWhatsAppUrl } from '../utils/media';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const { settings } = useSite();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  useEffect(() => {
    setLoading(true);
    setError('');
    publicApi
      .getServiceBySlug(slug)
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F5EF] flex items-center justify-center pt-24">
        <div className="w-10 h-10 border-2 border-[#C5A15B] border-t-[#4A1026] rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !data?.service) {
    return (
      <div className="min-h-screen bg-[#F8F5EF] flex flex-col items-center justify-center pt-24 px-6 text-center">
        <h1 className="font-display text-4xl text-[#4A1026]">Service Not Found</h1>
        <Link
          to="/services"
          className="mt-6 px-6 py-3 bg-[#4A1026] text-[#E8D7B5] text-xs uppercase tracking-[0.2em]"
        >
          Back to All Services
        </Link>
      </div>
    );
  }

  const { service, related = [] } = data;
  const allPhotos = [
    ...(service.coverImageUrl ? [{ url: service.coverImageUrl, caption: service.title }] : []),
    ...(service.galleryImages || []),
  ];

  const whatsappHref = buildWhatsAppUrl(
    settings?.whatsappNumber,
    `Hello New Hanuman Decorators, I would like to enquire about ${service.title}. Please share more details.`
  );

  return (
    <>
      <SEOHead
        pageKey="services"
        title={`${service.title} | New Hanuman Decorators`}
        description={service.shortDescription}
        image={service.coverImageUrl}
        canonicalPath={`/services/${service.slug}`}
      />

      <section className="pt-28 pb-16 lg:pt-36 lg:pb-24 bg-[#F8F5EF]">
        <div className="editorial-container">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#681C35] hover:text-[#4A1026] mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div
                onClick={() => setLightboxIdx(0)}
                className="aspect-[16/10] cursor-pointer overflow-hidden border border-[#E8D7B5] shadow-editorial"
              >
                <SmartImage
                  src={service.coverImageUrl}
                  alt={service.title}
                  width={1200}
                  eager
                  className="w-full h-full hover:scale-105 transition-transform duration-700"
                />
              </div>

              {allPhotos.length > 1 && (
                <div className="grid grid-cols-3 gap-4">
                  {allPhotos.slice(1).map((img, i) => (
                    <div
                      key={i}
                      onClick={() => setLightboxIdx(i + 1)}
                      className="aspect-[4/3] cursor-pointer overflow-hidden border border-[#E8D7B5]"
                    >
                      <SmartImage
                        src={img.url}
                        alt={img.caption || service.title}
                        width={500}
                        className="w-full h-full hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 space-y-6">
              <span className="inline-block text-[11px] uppercase tracking-[0.26em] text-[#A98748] font-semibold">
                {service.category}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl text-[#4A1026] leading-tight">
                {service.title}
              </h1>
              <p className="text-base text-[#171514]/80 leading-relaxed">
                {service.detailedDescription}
              </p>

              {service.features?.length > 0 && (
                <div className="bg-[#FDFBF7] border border-[#E8D7B5] p-6 space-y-3">
                  <p className="text-xs uppercase tracking-[0.22em] text-[#4A1026] font-semibold">
                    What This Service Includes
                  </p>
                  <ul className="space-y-2.5">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-[#171514]/85">
                        <Check className="w-4 h-4 text-[#C5A15B] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#service-enquiry"
                  className="inline-flex items-center gap-2 bg-[#4A1026] text-[#F8F5EF] px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#681C35] transition-colors"
                >
                  <span>Request Quote</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A15B]" />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#C5A15B] text-[#4A1026] px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#E8D7B5]/40 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section id="service-enquiry" className="py-16 lg:py-20 bg-[#F3EBDD]/70 border-y border-[#E8D7B5]">
        <div className="editorial-container max-w-4xl">
          <div className="text-center mb-10">
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#A98748] font-semibold">
              RESERVE YOUR DATE
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#4A1026] mt-2">
              Enquire for {service.title}
            </h2>
          </div>
          <EnquiryForm sourcePage={`service:${service.slug}`} defaultEventType={service.title} />
        </div>
      </section>

      {/* Related Services */}
      {related.length > 0 && (
        <section className="py-16 lg:py-20 bg-[#F8F5EF]">
          <div className="editorial-container">
            <h2 className="font-display text-3xl text-[#4A1026] mb-8">Related Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {related.map((srv) => (
                <Link key={srv._id} to={`/services/${srv.slug}`} className="group luxury-card">
                  <div className="aspect-[16/10] overflow-hidden">
                    <SmartImage
                      src={srv.coverImageUrl}
                      alt={srv.title}
                      width={600}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl text-[#4A1026]">{srv.title}</h3>
                    <p className="mt-2 text-xs text-[#171514]/75 line-clamp-2">
                      {srv.shortDescription}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Lightbox
        images={allPhotos}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(-1)}
        onNavigate={setLightboxIdx}
      />
    </>
  );
}

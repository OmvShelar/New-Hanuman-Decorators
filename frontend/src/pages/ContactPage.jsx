import { Phone, Mail, MapPin, Clock, MessageCircle, ExternalLink } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import SEOHead from '../components/common/SEOHead';
import PageBanner from '../components/common/PageBanner';
import EnquiryForm from '../components/common/EnquiryForm';
import { buildWhatsAppUrl } from '../utils/media';

export default function ContactPage() {
  const { settings } = useSite();

  return (
    <>
      <SEOHead pageKey="contact" canonicalPath="/contact" />
      <PageBanner
        eyebrow="CONNECT WITH OUR STUDIO"
        title="Begin Your Celebration Plan"
        subtitle="Visit our design studio, speak with our team or submit your event dates for a bespoke decoration consultation."
        imageUrl="/uploads/real/real-red-rose-gold-arch-stage.jpg"
      />

      <section id="enquiry-form" className="relative py-16 lg:py-24 bg-[#F8F5EF] overflow-hidden">
        <div className="pointer-events-none absolute top-16 right-10 w-96 h-96 rounded-full bg-[#C5A15B]/18 blur-[130px]" />
        <div className="editorial-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-ivory rounded-2xl p-8 space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-[#A98748] font-semibold">
                  STUDIO DETAILS
                </p>
                <h2 className="font-display text-3xl text-[#4A1026] mt-1">
                  {settings?.businessName || 'New Hanuman Decorators'}
                </h2>
                <p className="text-xs text-[#681C35] mt-1">
                  {settings?.marathiName || 'न्यू हनुमान डेकोरेटर्स'}
                </p>
              </div>

              <div className="space-y-4 text-sm text-[#171514]/85">
                {settings?.phone && (
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                    className="flex items-start gap-3.5 hover:text-[#4A1026]"
                  >
                    <Phone className="w-4 h-4 text-[#C5A15B] shrink-0 mt-1" />
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-[#A98748]">Phone</p>
                      <p className="font-medium">{settings.phone}</p>
                    </div>
                  </a>
                )}

                {settings?.email && (
                  <a
                    href={`mailto:${settings.email}`}
                    className="flex items-start gap-3.5 hover:text-[#4A1026]"
                  >
                    <Mail className="w-4 h-4 text-[#C5A15B] shrink-0 mt-1" />
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-[#A98748]">Email</p>
                      <p className="font-medium break-all">{settings.email}</p>
                    </div>
                  </a>
                )}

                {settings?.address && (
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-4 h-4 text-[#C5A15B] shrink-0 mt-1" />
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-[#A98748]">Studio Address</p>
                      <p>{settings.address}</p>
                    </div>
                  </div>
                )}

                {settings?.businessHours && (
                  <div className="flex items-start gap-3.5">
                    <Clock className="w-4 h-4 text-[#C5A15B] shrink-0 mt-1" />
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-[#A98748]">Business Hours</p>
                      <p>{settings.businessHours}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[#C5A15B]/30 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(settings?.whatsappNumber)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#4A1026] text-[#E8D7B5] px-5 py-3 rounded-full text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#681C35]"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A15B]" />
                  <span>WhatsApp Chat</span>
                </a>

                {settings?.googleMapsLink && (
                  <a
                    href={settings.googleMapsLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-[#C5A15B] text-[#4A1026] px-5 py-3 rounded-full text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E8D7B5]/40"
                  >
                    <span>Open Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            {settings?.googleMapsEmbedUrl && (
              <div className="rounded-2xl border border-[#E8D7B5] overflow-hidden h-64 bg-[#EFE6D5]">
                <iframe
                  title="New Hanuman Decorators Studio Map"
                  src={settings.googleMapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm sourcePage="contact-page" glass />
          </div>
        </div>
      </section>
    </>
  );
}

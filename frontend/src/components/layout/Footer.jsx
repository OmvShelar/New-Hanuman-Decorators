import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, MessageCircle, ExternalLink } from 'lucide-react';
import NHDLogo from '../brand/NHDLogo';
import { useSite } from '../../context/SiteContext';
import { buildWhatsAppUrl } from '../../utils/media';

export default function Footer() {
  const { settings, navigation } = useSite();
  const year = new Date().getFullYear();

  const quickLinks = (navigation || []).filter((n) => !n.isCta && n.isVisible !== false).slice(0, 6);

  const signatureServices = [
    { label: 'Weddings & Royal Mandaps', path: '/services/royal-wedding-mandap-stage-architecture' },
    { label: 'Engagements & Couple Lounges', path: '/services/engagement-ring-ceremony-couple-lounge' },
    { label: 'Birthdays & Milestones', path: '/services/bespoke-birthday-party-milestone-styling' },
    { label: 'Baby Showers & Naming', path: '/services/baby-shower-naming-ceremony-decor' },
    { label: 'Corporate Parties & Galas', path: '/services/corporate-parties-galas-brand-launches' },
    { label: 'VIP Events & Special Entries', path: '/services/vip-events-private-soirees-special-entries' },
  ];

  return (
    <footer className="bg-[#4A1026] text-[#F8F5EF] border-t border-[#C5A15B]/40">
      <div className="editorial-container py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <NHDLogo tone="light" size="md" showMarathi />
            </Link>
            <p className="text-sm leading-relaxed text-[#E8D7B5]/85 max-w-sm">
              {settings?.shortDescription ||
                'Crafting royal Indian wedding mandaps, opulent reception stages, and unforgettable floral celebrations with timeless craftsmanship.'}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={
                  settings?.instagramUrl && settings.instagramUrl !== 'https://instagram.com'
                    ? settings.instagramUrl
                    : 'https://www.instagram.com/new_hanuman_decorators/'
                }
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-[#C5A15B]/45 flex items-center justify-center text-[#E8D7B5] hover:bg-[#C5A15B] hover:text-[#171514] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              {settings?.facebookUrl && (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-10 h-10 rounded-full border border-[#C5A15B]/45 flex items-center justify-center text-[#E8D7B5] hover:bg-[#C5A15B] hover:text-[#171514] transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              <a
                href={buildWhatsAppUrl(settings?.whatsappNumber)}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full border border-[#C5A15B]/45 flex items-center justify-center text-[#E8D7B5] hover:bg-[#C5A15B] hover:text-[#171514] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-lg tracking-wider uppercase text-[#C5A15B]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E8D7B5]/80">
              {(quickLinks.length
                ? quickLinks
                : [
                    { label: 'Home', path: '/' },
                    { label: 'About Us', path: '/about' },
                    { label: 'Services', path: '/services' },
                    { label: 'Our Work', path: '/projects' },
                    { label: 'Gallery', path: '/gallery' },
                    { label: 'FAQ', path: '/faq' },
                  ]
              ).map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="hover:text-[#F8F5EF] hover:pl-1 transition-all duration-200 inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/faq"
                  className="hover:text-[#F8F5EF] hover:pl-1 transition-all duration-200 inline-block"
                >
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Signature Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-lg tracking-wider uppercase text-[#C5A15B]">
              Celebration Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E8D7B5]/80">
              {signatureServices.map((srv) => (
                <li key={srv.path}>
                  <Link
                    to={srv.path}
                    className="hover:text-[#F8F5EF] hover:pl-1 transition-all duration-200 inline-block"
                  >
                    {srv.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-lg tracking-wider uppercase text-[#C5A15B]">
              Design Studio
            </h3>
            <div className="space-y-3 text-sm text-[#E8D7B5]/85">
              {settings?.phone && (
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                  className="flex items-start gap-3 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C5A15B] shrink-0 mt-0.5" />
                  <span>{settings.phone}</span>
                </a>
              )}
              {settings?.email && (
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-start gap-3 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#C5A15B] shrink-0 mt-0.5" />
                  <span>{settings.email}</span>
                </a>
              )}
              {settings?.address && (
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C5A15B] shrink-0 mt-0.5" />
                  <span>{settings.address}</span>
                </div>
              )}
              {settings?.googleMapsLink && (
                <a
                  href={settings.googleMapsLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#C5A15B] hover:text-[#E8D7B5] pt-1"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-6 border-t border-[#C5A15B]/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8D7B5]/70">
          <p>
            © {year} {settings?.copyrightText || 'New Hanuman Decorators. All Rights Reserved.'}
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#F8F5EF] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#F8F5EF] transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/admin" className="text-[#C5A15B] hover:text-[#F8F5EF] transition-colors">
              Admin CMS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

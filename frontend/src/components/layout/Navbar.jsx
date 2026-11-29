import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import NHDLogo from '../brand/NHDLogo';
import { useSite } from '../../context/SiteContext';

export default function Navbar() {
  const { navigation, settings } = useSite();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const useLightText = isHome && !scrolled;

  const fallbackNav = [
    { _id: '1', label: 'Home', path: '/' },
    { _id: '2', label: 'About Us', path: '/about' },
    { _id: '3', label: 'Services', path: '/services' },
    { _id: '4', label: 'Our Work', path: '/projects' },
    { _id: '5', label: 'Gallery', path: '/gallery' },
    { _id: '6', label: 'Testimonials', path: '/#testimonials' },
    { _id: '7', label: 'Contact', path: '/contact' },
    { _id: '8', label: 'Get a Quote', path: '/contact#enquiry-form', isCta: true },
  ];

  const items = navigation?.length ? navigation : fallbackNav;
  const regularLinks = items.filter((item) => !item.isCta);
  const ctaItem = items.find((item) => item.isCta);

  const handleLinkClick = (e, item) => {
    if (item.path.includes('#')) {
      const [basePath, hash] = item.path.split('#');
      const targetPath = basePath || '/';
      if (location.pathname === targetPath) {
        e.preventDefault();
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        setMobileOpen(false);
      } else {
        e.preventDefault();
        navigate(item.path);
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 350);
      }
    }
  };

  const isActivePath = (path) => {
    if (path === '/') return location.pathname === '/';
    const clean = path.split('#')[0];
    return clean && location.pathname.startsWith(clean);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          useLightText
            ? 'bg-gradient-to-b from-[#171514]/70 via-[#171514]/35 to-transparent py-4'
            : 'bg-[#F8F5EF]/95 backdrop-blur-md border-b border-[#C5A15B]/30 shadow-sm py-3'
        }`}
      >
        <div className="editorial-container flex items-center justify-between gap-4">
          <Link to="/" aria-label="New Hanuman Decorators Home">
            <NHDLogo
              tone={useLightText ? 'light' : 'dark'}
              size="sm"
              showMarathi={!scrolled}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-7" aria-label="Primary navigation">
            {regularLinks.map((item) => {
              const active = isActivePath(item.path);
              return item.isExternal ? (
                <a
                  key={item._id || item.label}
                  href={item.path}
                  target="_blank"
                  rel="noreferrer"
                  className={`text-xs uppercase tracking-[0.18em] font-medium transition-colors duration-300 ${
                    useLightText
                      ? 'text-[#F8F5EF]/90 hover:text-[#E8D7B5]'
                      : 'text-[#171514]/85 hover:text-[#4A1026]'
                  }`}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item._id || item.label}
                  to={item.path}
                  onClick={(e) => handleLinkClick(e, item)}
                  className={`relative py-1 text-xs uppercase tracking-[0.18em] font-medium transition-colors duration-300 ${
                    useLightText
                      ? active
                        ? 'text-[#E8D7B5]'
                        : 'text-[#F8F5EF]/90 hover:text-[#E8D7B5]'
                      : active
                      ? 'text-[#4A1026]'
                      : 'text-[#171514]/80 hover:text-[#4A1026]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#C5A15B]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden xl:flex items-center gap-4">
            {settings?.phone && (
              <a
                href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                className={`hidden 2xl:inline-flex items-center gap-1.5 text-xs tracking-wider transition-colors ${
                  useLightText
                    ? 'text-[#E8D7B5] hover:text-white'
                    : 'text-[#4A1026] hover:text-[#A98748]'
                }`}
              >
                <Phone className="w-3.5 h-3.5 text-[#C5A15B]" />
                <span>{settings.phone}</span>
              </a>
            )}
            {ctaItem && (
              <Link
                to={ctaItem.path}
                onClick={(e) => handleLinkClick(e, ctaItem)}
                className={`px-5 py-2.5 text-xs uppercase tracking-[0.2em] font-semibold border transition-all duration-300 ${
                  useLightText
                    ? 'border-[#C5A15B] bg-[#4A1026]/80 text-[#E8D7B5] hover:bg-[#C5A15B] hover:text-[#171514]'
                    : 'border-[#4A1026] bg-[#4A1026] text-[#F8F5EF] hover:bg-[#681C35] hover:border-[#C5A15B]'
                }`}
              >
                {ctaItem.label}
              </Link>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className={`xl:hidden p-2 border transition-colors ${
              useLightText
                ? 'border-[#E8D7B5]/40 text-[#F8F5EF]'
                : 'border-[#C5A15B]/50 text-[#4A1026]'
            }`}
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-[#171514]/60 backdrop-blur-sm xl:hidden"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="ml-auto h-full w-full max-w-sm bg-[#F8F5EF] border-l border-[#C5A15B]/40 flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#E8D7B5]">
                  <NHDLogo tone="dark" size="sm" showMarathi />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="p-2 text-[#4A1026] border border-[#E8D7B5]"
                    aria-label="Close navigation menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1">
                  {items.map((item, idx) => (
                    <motion.div
                      key={item._id || item.label}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                    >
                      <Link
                        to={item.path}
                        onClick={(e) => handleLinkClick(e, item)}
                        className={`block py-3.5 px-3 border-b border-[#E8D7B5]/60 text-sm uppercase tracking-[0.18em] ${
                          item.isCta
                            ? 'mt-4 text-center bg-[#4A1026] text-[#E8D7B5] font-semibold border-none'
                            : isActivePath(item.path)
                            ? 'text-[#4A1026] font-semibold bg-[#E8D7B5]/35'
                            : 'text-[#171514]/85 hover:text-[#4A1026]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#E8D7B5] text-xs text-[#681C35] space-y-2">
                {settings?.phone && (
                  <p className="font-medium">Call Studio: {settings.phone}</p>
                )}
                {settings?.email && <p>{settings.email}</p>}
                <p className="text-[#A98748] uppercase tracking-widest pt-1">
                  {settings?.city || 'Maharashtra, India'}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

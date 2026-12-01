import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSite } from '../../context/SiteContext';
import { buildWhatsAppUrl } from '../../utils/media';

export default function WhatsAppFloatingButton() {
  const { settings } = useSite();
  const href = buildWhatsAppUrl(settings?.whatsappNumber);

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.8 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      aria-label="Chat with New Hanuman Decorators on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[75] flex items-center gap-2.5 rounded-full bg-[#4A1026]/92 backdrop-blur-md text-[#F8F5EF] border border-[#C5A15B]/75 p-3.5 sm:px-5 sm:py-3 shadow-2xl hover:bg-[#681C35] transition-colors group"
    >
      <MessageCircle className="w-5 h-5 text-[#C5A15B]" />
      <span className="hidden sm:inline text-xs uppercase tracking-[0.18em] font-semibold text-[#E8D7B5] group-hover:text-white">
        WhatsApp Us
      </span>
    </motion.a>
  );
}

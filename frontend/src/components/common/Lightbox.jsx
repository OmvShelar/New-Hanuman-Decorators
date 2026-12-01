import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { resolveMediaUrl } from '../../utils/media';

export default function Lightbox({ images = [], activeIndex = -1, onClose, onNavigate }) {
  const isOpen = activeIndex >= 0 && activeIndex < images.length;
  const current = isOpen ? images[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % images.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, activeIndex, images.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] bg-[#171514]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="glass-pill absolute top-4 right-4 sm:top-5 sm:right-5 z-20 p-2.5 rounded-full text-[#F8F5EF] hover:bg-[#4A1026] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex - 1 + images.length) % images.length);
                }}
                aria-label="Previous image"
                className="glass-pill absolute left-2.5 sm:left-8 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full text-[#F8F5EF] hover:bg-[#4A1026] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex + 1) % images.length);
                }}
                aria-label="Next image"
                className="glass-pill absolute right-2.5 sm:right-8 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full text-[#F8F5EF] hover:bg-[#4A1026] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full flex flex-col items-center px-2 sm:px-0"
          >
            <img
              src={resolveMediaUrl(current.imageUrl || current.url)}
              alt={current.title || current.caption || 'Decoration photograph'}
              className="max-h-[70vh] sm:max-h-[78vh] w-auto max-w-full rounded-xl object-contain border border-[#C5A15B]/40 shadow-2xl"
            />
            {(current.title || current.caption || current.description) && (
              <div className="mt-4 text-center max-w-xl px-4">
                <p className="font-display text-xl sm:text-2xl text-[#E8D7B5]">
                  {current.title || current.caption}
                </p>
                {current.description && (
                  <p className="text-xs text-[#F8F5EF]/75 mt-1">{current.description}</p>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

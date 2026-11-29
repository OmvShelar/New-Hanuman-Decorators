import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NHDLogo from './NHDLogo';

const SESSION_KEY = 'nhd_cinematic_intro_played';

export default function CinematicLoader() {
  const [visible, setVisible] = useState(() => {
    try {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
      if (reduced) return false;
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) return undefined;
    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // ignore storage restrictions
      }
      setVisible(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [visible]);

  const dismiss = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="nhd-loader"
          onClick={dismiss}
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#2A0815] text-[#F8F5EF] px-6 cursor-pointer select-none overflow-hidden"
          aria-label="Loading New Hanuman Decorators"
        >
          {/* Ambient radial glow */}
          <div
            className="absolute inset-0 pointer-events-none opacity-40"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(197, 161, 91, 0.22) 0%, rgba(42, 8, 21, 0) 60%)',
            }}
          />

          <div className="relative flex flex-col items-center text-center max-w-md">
            {/* Golden Rotating Ornamental Halo */}
            <div className="relative flex items-center justify-center mb-6">
              <motion.svg
                viewBox="0 0 140 140"
                className="w-32 h-32 sm:w-36 sm:h-36 absolute"
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              >
                <circle
                  cx="70"
                  cy="70"
                  r="64"
                  fill="none"
                  stroke="#C5A15B"
                  strokeWidth="0.9"
                  strokeDasharray="6 6"
                  strokeOpacity="0.6"
                />
                <circle
                  cx="70"
                  cy="70"
                  r="56"
                  fill="none"
                  stroke="#E8D7B5"
                  strokeWidth="0.6"
                  strokeOpacity="0.4"
                />
              </motion.svg>

              <motion.div
                initial={{ opacity: 0, scale: 0.86 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              >
                <NHDLogo variant="monogram" tone="light" size="xl" />
              </motion.div>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="font-display text-2xl sm:text-3xl tracking-[0.22em] uppercase text-[#F8F5EF]"
            >
              New Hanuman Decorators
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xs sm:text-sm tracking-[0.2em] text-[#E8D7B5]/85 mt-1.5"
            >
              न्यू हनुमान डेकोरेटर्स
            </motion.p>

            {/* Animated Gold Loading Line */}
            <div className="w-52 h-[1.5px] bg-[#681C35] mt-6 overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full bg-gradient-to-r from-[#A98748] via-[#E8D7B5] to-[#C5A15B]"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="mt-4 text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#C5A15B]"
            >
              Creating Extraordinary Celebrations
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

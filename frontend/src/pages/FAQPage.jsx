import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { publicApi } from '../services/api';
import SEOHead from '../components/common/SEOHead';
import PageBanner from '../components/common/PageBanner';

export default function FAQPage() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    publicApi
      .getFAQs()
      .then((res) => {
        const list = res.faqs || [];
        setFaqs(list);
        if (list.length > 0) setOpenId(list[0]._id);
      })
      .catch(() => setFaqs([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <SEOHead pageKey="faq" canonicalPath="/faq" />
      <PageBanner
        eyebrow="FREQUENTLY ASKED QUESTIONS"
        title="Planning Clarity & Guidance"
        subtitle="Everything you need to know about booking timelines, bespoke mandap styling, milestone birthdays, corporate galas and consultations."
        imageUrl="/uploads/real/real-palace-jali-ivory-stage.jpg"
      />

      <section className="py-16 lg:py-24 bg-[#F8F5EF]">
        <div className="editorial-container max-w-3xl">
          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-20 bg-[#EFE6D5] animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {faqs.map((faq) => {
                const isOpen = openId === faq._id;
                return (
                  <div
                    key={faq._id}
                    className="bg-[#FDFBF7] border border-[#E8D7B5] transition-colors hover:border-[#C5A15B]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : faq._id)}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                    >
                      <div>
                        {faq.category && (
                          <span className="text-[10px] uppercase tracking-[0.22em] text-[#A98748] block mb-1">
                            {faq.category}
                          </span>
                        )}
                        <h2 className="font-display text-xl sm:text-2xl text-[#4A1026]">
                          {faq.question}
                        </h2>
                      </div>
                      <span className="w-8 h-8 border border-[#E8D7B5] flex items-center justify-center text-[#4A1026] shrink-0">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 pt-1 text-sm text-[#171514]/80 leading-relaxed border-t border-[#E8D7B5]/60">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-12 text-center bg-[#F3EBDD] border border-[#C5A15B]/50 p-8">
            <h3 className="font-display text-2xl text-[#4A1026]">Still Have Questions?</h3>
            <p className="text-sm text-[#171514]/75 mt-2">
              Reach out to our team for personalized guidance on your celebration venue and theme.
            </p>
            <Link
              to="/contact"
              className="inline-block mt-5 bg-[#4A1026] text-[#E8D7B5] px-7 py-3 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#681C35]"
            >
              Contact Studio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

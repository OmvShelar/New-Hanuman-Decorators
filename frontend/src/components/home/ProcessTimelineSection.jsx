import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export default function ProcessTimelineSection({ content }) {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  const steps = content?.processSteps || [];

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (reduced || !sectionRef.current || !lineRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 70%',
            scrub: 0.4,
          },
        }
      );

      gsap.utils.toArray('.process-step-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            delay: i * 0.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [steps.length]);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 lg:py-28 bg-[#F8F5EF] border-y border-[#E8D7B5]/80 overflow-hidden"
    >
      {/* Ambient Soft Glow Orbs for Glassmorphism */}
      <div className="pointer-events-none absolute top-20 left-10 w-80 h-80 rounded-full bg-[#C5A15B]/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-16 right-10 w-96 h-96 rounded-full bg-[#681C35]/12 blur-[130px]" />

      <div className="editorial-container relative z-10">
        <SectionHeader
          eyebrow={content?.processEyebrow || 'OUR PROCESS'}
          title={content?.processHeading || 'The Signature Experience'}
          subtitle={
            content?.processSubtitle ||
            'From your initial vision to the moment your guests step beneath the floral canopy, every stage unfolds seamlessly.'
          }
          centered
        />

        <div className="relative mt-16 max-w-4xl mx-auto">
          {/* Vertical Gold Progress Track */}
          <div className="hidden md:block absolute left-1/2 top-2 bottom-2 w-[1px] -translate-x-1/2 bg-[#E8D7B5]">
            <div
              ref={lineRef}
              className="w-full h-full bg-gradient-to-b from-[#4A1026] via-[#C5A15B] to-[#4A1026] origin-top scale-y-0"
            />
          </div>

          <div className="space-y-10 md:space-y-14">
            {steps.map((step, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={step._id || step.stepNumber || index}
                  className={`process-step-card relative flex flex-col md:flex-row items-start md:items-center ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Center Medallion Node */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#4A1026] border-2 border-[#C5A15B] items-center justify-center text-xs font-semibold tracking-widest text-[#E8D7B5] shadow-gold z-10">
                    {step.stepNumber || `0${index + 1}`}
                  </div>

                  <div
                    className={`w-full md:w-[44%] glass-ivory rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 ${
                      isLeft ? 'md:text-right' : 'md:text-left'
                    }`}
                  >
                    <span className="md:hidden inline-block text-xs font-semibold tracking-[0.2em] text-[#C5A15B] mb-2">
                      STEP {step.stepNumber || `0${index + 1}`}
                    </span>
                    <h3 className="font-display text-2xl text-[#4A1026] font-medium">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#171514]/75 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

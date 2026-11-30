import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Hairline gold scroll progress bar fixed at the top of the viewport.
 */
export function ScrollProgressBar() {
  const barRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !barRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.to(barRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25,
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[2.5px] z-[90] pointer-events-none bg-transparent">
      <div
        ref={barRef}
        className="h-full origin-left scale-x-0 bg-gradient-to-r from-[#A98748] via-[#C5A15B] to-[#681C35]"
      />
    </div>
  );
}

/**
 * GSAP ScrollTrigger upward editorial reveal wrapper.
 */
export function RevealBlock({ children, className = '', delay = 0, y = 36 }) {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !ref.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Classy clip-path image reveal with subtle inner scale settle on scroll.
 */
export function RevealImage({ children, className = '', delay = 0 }) {
  const wrapRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !wrapRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrapRef.current,
        { clipPath: 'inset(8% 0% 0% 0%)', opacity: 0.25, scale: 1.04 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          scale: 1,
          duration: 1.05,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, wrapRef);
    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={wrapRef} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  );
}

/**
 * Subtle vertical parallax frame driven by ScrollTrigger scrub.
 */
export function ParallaxFrame({ children, className = '', offset = 28 }) {
  const containerRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current || !innerRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        innerRef.current,
        { y: -offset },
        {
          y: offset,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [offset]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <div ref={innerRef} className="w-full h-full will-change-transform">
        {children}
      </div>
    </div>
  );
}

/**
 * Expanding gold ornamental hairline triggered on scroll.
 */
export function GoldRule({ className = '', centered = false }) {
  const ruleRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !ruleRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ruleRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: ruleRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, ruleRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ruleRef}
      className={`h-[1px] bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent ${
        centered ? 'origin-center mx-auto' : 'origin-left'
      } ${className}`}
    />
  );
}

/**
 * Animated counter triggered once when scrolled into view.
 */
export function AnimatedCounter({ target = 0, suffix = '+', isPlaceholder = false }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!target || target <= 0) {
      setDisplay(0);
      return undefined;
    }

    if (prefersReducedMotion()) {
      setDisplay(target);
      return undefined;
    }

    const counterObj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(counterObj, {
        val: target,
        duration: 1.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 88%',
          once: true,
        },
        onUpdate: () => setDisplay(Math.round(counterObj.val)),
      });
    }, ref);

    return () => ctx.revert();
  }, [target]);

  if (!target || target <= 0 || isPlaceholder) {
    return (
      <span ref={ref} className="font-display text-4xl sm:text-5xl text-[#4A1026]">
        —
      </span>
    );
  }

  return (
    <span ref={ref} className="font-display text-4xl sm:text-5xl text-[#4A1026] tabular-nums">
      {display}
      <span className="text-[#C5A15B]">{suffix}</span>
    </span>
  );
}

/**
 * Smooth cinematic scale-settle + vertical drift on scroll for hero & portrait images.
 */
export function ScaleParallaxImage({ children, className = '', startScale = 1.12, yShift = 20 }) {
  const wrapRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !wrapRef.current || !innerRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        innerRef.current,
        { scale: startScale, y: -yShift },
        {
          scale: 1,
          y: yShift,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, wrapRef);
    return () => ctx.revert();
  }, [startScale, yShift]);

  return (
    <div ref={wrapRef} className={`overflow-hidden ${className}`}>
      <div ref={innerRef} className="w-full h-full will-change-transform">
        {children}
      </div>
    </div>
  );
}

/**
 * Subtle 3D tilt-and-settle reveal driven by ScrollTrigger for editorial portraits & glass cards.
 */
export function ScrollTiltCard({
  children,
  className = '',
  initialRotate = -3,
  initialY = 44,
  delay = 0,
}) {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !ref.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: initialY, rotateZ: initialRotate, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          rotateZ: 0,
          scale: 1,
          duration: 1,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [initialRotate, initialY, delay]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/**
 * Staggers all direct or nested `.stagger-item` children on scroll.
 */
export function StaggerRevealGrid({ children, className = '', stagger = 0.08 }) {
  const gridRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !gridRef.current) return undefined;
    const ctx = gsap.context(() => {
      const items = gridRef.current.querySelectorAll('.stagger-item');
      if (!items.length) return;
      gsap.fromTo(
        items,
        { opacity: 0, y: 34, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          stagger,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, gridRef);
    return () => ctx.revert();
  }, [stagger]);

  return (
    <div ref={gridRef} className={className}>
      {children}
    </div>
  );
}

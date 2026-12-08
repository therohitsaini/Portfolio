'use client';

import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

/**
 * Back-to-top control. The ring fills with page scroll progress and the arrow
 * rolls upward on hover before the page scrolls home.
 */
export function BackToTop() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const pathLength = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <motion.button
      type="button"
      onClick={scrollToTop}
      initial="rest"
      whileHover="hover"
      whileFocus="hover"
      whileTap={{ scale: 0.94 }}
      className="group flex items-center gap-4 text-left"
    >
      <span className="relative grid h-14 w-14 place-items-center">
        <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle cx="32" cy="32" r="30" fill="none" stroke="rgb(244 240 232 / 0.18)" strokeWidth="1" />
          <motion.circle
            cx="32"
            cy="32"
            r="30"
            fill="none"
            stroke="#C16B45"
            strokeWidth="1.5"
            style={{ pathLength }}
          />
        </svg>
        <span className="relative h-5 w-5 overflow-hidden">
          <motion.span
            className="absolute inset-0"
            variants={{ rest: { y: 0 }, hover: { y: '-120%' } }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <ArrowUp className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </motion.span>
          <motion.span
            className="absolute inset-0 text-terracotta"
            variants={{ rest: { y: '120%' }, hover: { y: 0 } }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <ArrowUp className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </motion.span>
        </span>
      </span>
      <span className="eyebrow text-ash transition-colors group-hover:text-ivory">Back to top</span>
    </motion.button>
  );
}

'use client';

import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Portrait } from '@/components/ui/Portrait';
import { profile } from '@/data/profile';
import { cn } from '@/lib/utils';

// WebGL is client-only and heavy, so it is split out of the initial bundle.
const HeroScene = dynamic(() => import('@/components/three/HeroScene'), { ssr: false });

const EASE = [0.22, 1, 0.36, 1] as const;

/** The last word of the headline carries the single terracotta accent. */
function splitHeadline(headline: string) {
  const words = headline.trim().split(/\s+/);
  return words.map((text, i) => ({ text, accent: i === words.length - 1 }));
}

const DETAILS = [
  { label: 'Based in', value: profile.location },
  { label: 'Role', value: profile.title },
  { label: 'Focus', value: profile.specialty },
  { label: 'Experience', value: profile.experience },
];

export function Hero() {
  const reduceMotion = useReducedMotion();
  const words = splitHeadline(profile.headline);

  // Pointer position (-0.5…0.5) drives a slow parallax between portrait and object.
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 50, damping: 20 });
  const my = useSpring(rawY, { stiffness: 50, damping: 20 });
  const portraitX = useTransform(mx, (v) => v * -10);
  const portraitY = useTransform(my, (v) => v * -10);
  const objectX = useTransform(mx, (v) => v * 22);
  const objectY = useTransform(my, (v) => v * 16);

  useEffect(() => {
    if (reduceMotion) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      rawX.set(e.clientX / window.innerWidth - 0.5);
      rawY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [rawX, rawY, reduceMotion]);

  return (
    <section id="home" aria-labelledby="hero-title" className="relative pt-28 lg:pt-36">
      <div className="container-page">
        <div className="grid gap-x-10 gap-y-16 lg:grid-cols-12 lg:items-end">
          {/* Copy */}
          <div className="lg:col-span-7 lg:pb-6">
            {profile.availability.open && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, ease: EASE }}
                className="flex items-center gap-3 text-sm text-charcoal/75"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
                </span>
                {profile.availability.label}
              </motion.p>
            )}

            <h1
              id="hero-title"
              className="mt-8 text-[clamp(3.25rem,7.5vw,7.25rem)] leading-[0.92] tracking-[-0.025em]"
            >
              {words.map((word, i) => (
                <span
                  key={`${word.text}-${i}`}
                  className="-mb-[0.16em] mr-[0.2em] inline-block overflow-hidden pb-[0.16em] align-bottom last:mr-0"
                >
                  <motion.span
                    className={cn('inline-block', word.accent && 'pr-[0.04em] italic text-terracotta')}
                    initial={{ y: '112%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.1, delay: 0.1 + i * 0.07, ease: EASE }}
                  >
                    {word.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.65, ease: EASE }}
              className="mt-10 lg:ml-[16.666%]"
            >
              <p className="max-w-md text-lg leading-relaxed text-charcoal/80 sm:text-xl sm:leading-relaxed">
                {profile.intro}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
                <ButtonLink href="#work">
                  Explore My Work
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </ButtonLink>
                <ButtonLink href="#contact" variant="text">
                  Let’s Talk
                </ButtonLink>
              </div>
            </motion.div>
          </div>

          {/* Portrait + 3D still life */}
          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:mx-0 lg:ml-auto lg:max-w-[30rem]"
          >
            <motion.div style={{ x: portraitX, y: portraitY }}>
              <Portrait
                sizes="(min-width: 1024px) 480px, 90vw"
                priority
                className="aspect-[4/5] w-full"
              />
            </motion.div>

            <motion.div
              style={{ x: objectX, y: objectY }}
              className="absolute -bottom-[9%] -left-[9%] aspect-square w-[66%] sm:-left-[20%] lg:-left-[34%] lg:w-[72%]"
            >
              <HeroScene />
            </motion.div>

            {/* Right-aligned so the still life never sits on top of it. */}
            <figcaption className="mt-4 border-t border-sand pt-3 text-right text-xs text-charcoal/60">
              Fig. 01 — The stack, in layers
            </figcaption>
          </motion.figure>
        </div>

        {/* Role and location details */}
        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9, ease: EASE }}
          className="mt-20 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-sand py-7 lg:mt-24 lg:grid-cols-4"
        >
          {DETAILS.map((item) => (
            <div key={item.label}>
              <dt className="eyebrow text-charcoal/55">{item.label}</dt>
              <dd className="mt-2.5 text-[15px] leading-snug">{item.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}

'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Reveal } from '@/components/ui/Reveal';
import { Accent, SectionHeading } from '@/components/ui/SectionHeading';
import { education, experience } from '@/data/experience';

export function Experience() {
  const timeline = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timeline,
    offset: ['start 75%', 'end 55%'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="py-28 lg:py-44">
      <div className="container-page">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          id="experience-title"
          title={
            <>
              A short record of <Accent>shipping.</Accent>
            </>
          }
        />

        <div ref={timeline} className="relative">
          {/* Rail + scroll-linked progress */}
          <div className="absolute bottom-0 left-0 top-0 w-px bg-sand" aria-hidden="true" />
          <motion.div
            style={{ scaleY: progress }}
            className="absolute bottom-0 left-0 top-0 w-px origin-top bg-terracotta"
            aria-hidden="true"
          />

          <ol>
            {experience.map((job) => (
              <Reveal
                as="li"
                key={job.company}
                className="grid gap-x-10 gap-y-6 border-t border-sand py-12 pl-6 first:border-charcoal sm:pl-10 lg:grid-cols-12 lg:py-16 lg:pl-0"
              >
                <div className="lg:col-span-3 lg:pl-10">
                  <p className="eyebrow leading-relaxed text-charcoal/70">{job.period}</p>
                  {job.current && (
                    <p className="mt-4 flex items-center gap-2.5 text-sm text-sage-deep">
                      <span className="h-1.5 w-1.5 rounded-full bg-sage" aria-hidden="true" />
                      Current role
                    </p>
                  )}
                </div>

                <article className="lg:col-span-9">
                  <h3 className="text-4xl leading-[1.02] tracking-[-0.015em] sm:text-[3.25rem]">
                    {job.role}
                  </h3>
                  <p className="mt-3 text-lg">
                    {job.company}
                    {job.location && <span className="text-charcoal/60"> — {job.location}</span>}
                  </p>

                  <ul className="mt-9 max-w-3xl">
                    {job.highlights.map((item) => (
                      <li
                        key={item}
                        className="grid grid-cols-[1.75rem_1fr] border-t border-sand py-4 text-[17px] leading-relaxed text-charcoal/80"
                      >
                        <span className="text-terracotta" aria-hidden="true">
                          —
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 text-sm text-charcoal/60">
                    <span className="sr-only">Technologies: </span>
                    {job.tags.join('  /  ')}
                  </p>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Education */}
        <div className="mt-20 grid gap-x-10 gap-y-8 lg:mt-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <h3 className="eyebrow font-sans font-medium text-charcoal/60">Education</h3>
          </Reveal>
          <ul className="border-t border-charcoal lg:col-span-9">
            {education.map((item) => (
              <Reveal
                as="li"
                key={item.short}
                y={16}
                className="grid items-baseline gap-x-8 gap-y-1 border-b border-sand py-6 sm:grid-cols-[7rem_1fr_auto]"
              >
                <span className="font-display text-4xl leading-none">{item.short}</span>
                <div>
                  <p className="text-lg">{item.degree}</p>
                  <p className="mt-1 text-[15px] text-charcoal/65">{item.institution}</p>
                </div>
                {item.status && (
                  <span className="eyebrow text-terracotta-deep">{item.status}</span>
                )}
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

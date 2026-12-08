'use client';

import { useState } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { Accent, SectionHeading } from '@/components/ui/SectionHeading';
import { SkillSphere } from '@/components/ui/SkillSphere';
import { skillCategories } from '@/data/skills';
import { cn } from '@/lib/utils';

export function Skills() {
  // `pinned` is set by click/tap, `hovered` by pointer or keyboard focus.
  const [pinned, setPinned] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const active = hovered ?? pinned;

  return (
    <section id="skills" aria-labelledby="skills-title" className="overflow-hidden bg-sand/40 py-28 lg:py-44">
      <div className="container-page">
        <SectionHeading
          index="03"
          eyebrow="Technology"
          id="skills-title"
          title={
            <>
              One stack, from storefront <Accent>to server.</Accent>
            </>
          }
          description="The tools I use every day. Choose a discipline to find it on the globe."
        />

        <div className="grid items-center gap-x-10 gap-y-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SkillSphere categories={skillCategories} active={active} />
          </Reveal>

          {/* Index of disciplines — rows, not cards */}
          <ul className="border-t border-charcoal lg:col-span-6 lg:col-start-7">
            {skillCategories.map((category, i) => {
              const Icon = category.icon;
              const isActive = active === category.id;
              return (
                <li key={category.id} className="border-b border-charcoal/20">
                  <button
                    type="button"
                    aria-pressed={pinned === category.id}
                    onClick={() => setPinned((p) => (p === category.id ? null : category.id))}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(category.id)}
                    onPointerLeave={() => setHovered(null)}
                    onFocus={() => setHovered(category.id)}
                    onBlur={() => setHovered(null)}
                    className="group grid w-full grid-cols-[2.25rem_1fr_auto] items-baseline gap-x-4 py-6 text-left sm:grid-cols-[3rem_11rem_1fr_auto] sm:gap-x-6"
                  >
                    <span className="text-xs tabular-nums text-charcoal/50">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={cn(
                        'font-display text-3xl leading-none transition-all duration-500 sm:text-4xl',
                        isActive && 'translate-x-2 italic text-terracotta-deep',
                      )}
                    >
                      {category.title}
                    </span>
                    <span className="col-span-2 col-start-2 mt-3 block sm:col-span-1 sm:col-start-3 sm:mt-0">
                      <span className="block text-[15px] leading-relaxed text-charcoal">
                        {category.skills.join(', ')}
                      </span>
                      <span className="mt-1 block text-sm text-charcoal/60">{category.blurb}</span>
                    </span>
                    <Icon
                      className={cn(
                        'col-start-3 row-start-1 h-5 w-5 self-center transition-colors duration-500 sm:col-start-4',
                        isActive ? 'text-terracotta-deep' : 'text-charcoal/40',
                      )}
                      strokeWidth={1.25}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

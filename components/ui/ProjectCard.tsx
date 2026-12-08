import { ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/profile';
import type { Project } from '@/types';
import { accentStyle, cn } from '@/lib/utils';
import { ProjectVisual } from './ProjectVisual';
import { TiltCard } from './TiltCard';

const LINK_META = [
  { key: 'live', label: 'Live site' },
  { key: 'github', label: 'Source' },
  { key: 'caseStudy', label: 'Case study' },
] as const;

interface ProjectCardProps {
  project: Project;
  index: number;
  total: number;
}

/** One project as an editorial spread on a dark section; sides alternate per row. */
export function ProjectCard({ project, index, total }: ProjectCardProps) {
  const links = [
    ...LINK_META.filter(({ key }) => project.links[key]).map(({ key, label }) => ({
      label: key === 'live' ? (project.links.liveLabel ?? label) : label,
      href: project.links[key] as string,
    })),
    ...(project.links.more ?? []),
  ];

  // Explicit 12-column placement; DOM order stays visual → text for small screens.
  const flipped = !project.featured && index % 2 === 1;
  const visualCols = project.featured
    ? 'lg:col-span-8 lg:col-start-1'
    : flipped
      ? 'lg:col-span-6 lg:col-start-7'
      : 'lg:col-span-6 lg:col-start-1';
  const textCols = project.featured
    ? 'lg:col-span-4 lg:col-start-9'
    : flipped
      ? 'lg:col-span-5 lg:col-start-1'
      : 'lg:col-span-5 lg:col-start-8';

  return (
    <article
      style={accentStyle(project.accent)}
      className="grid gap-x-10 gap-y-9 lg:grid-cols-12 lg:items-start"
    >
      <div className={cn('[perspective:1400px] lg:row-start-1', visualCols)}>
        <TiltCard>
          <ProjectVisual
            project={project}
            className={
              project.featured ? (project.image ? 'aspect-video' : 'aspect-[16/11]') : 'aspect-[5/4]'
            }
          />
        </TiltCard>
      </div>

      <div className={cn('flex flex-col lg:row-start-1 lg:pt-1', textCols)}>
        <p className="flex items-baseline justify-between gap-4 text-xs text-ash">
          <span className="tabular-nums">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <span className="eyebrow text-right leading-relaxed">{project.category}</span>
        </p>

        <h3 className="mt-7 text-5xl leading-[0.98] tracking-[-0.02em] sm:text-6xl">
          {project.title}
        </h3>
        <p className="mt-5 text-lg leading-relaxed text-ash">{project.description}</p>

        <ul className="mt-8 border-t border-ivory/15">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-baseline gap-4 border-b border-ivory/15 py-3 text-[15px]">
              <span className="accent-bg h-1 w-1 shrink-0 -translate-y-1" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm leading-relaxed text-ash">
          <span className="sr-only">Technologies: </span>
          {project.tech.join('  /  ')}
        </p>

        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
          {links.length > 0 ? (
            links.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center gap-2 text-[15px] font-medium"
              >
                <span className="link-line">{label}</span>
                <span className="sr-only"> — {project.title}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-terracotta transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            ))
          ) : (
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent(`About ${project.title}`)}`}
              className="group inline-flex min-h-11 items-center gap-2 text-[15px] font-medium"
            >
              <span className="link-line">Ask me about this project</span>
              <ArrowUpRight
                className="h-4 w-4 text-terracotta transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

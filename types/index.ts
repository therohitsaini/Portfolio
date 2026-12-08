import type { LucideIcon } from 'lucide-react';

export type Accent = 'terracotta' | 'sage' | 'sand';

export type ProjectVisualKind = 'booking' | 'chat' | 'builder' | 'geo' | 'commerce' | 'labels';

export interface ProjectLinks {
  /** Public repository URL. Leave null until there is a real one. */
  github: string | null;
  /** Live demo / production URL. Leave null until there is a real one. */
  live: string | null;
  /** Case study URL (internal route or external). Leave null until written. */
  caseStudy: string | null;
  /** Overrides the default "Live site" label, e.g. 'Shopify App Store'. */
  liveLabel?: string;
  /** Any further real links, rendered after the ones above. */
  more?: { label: string; href: string }[];
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  tech: string[];
  accent: Accent;
  /** Abstract illustration shown until a real screenshot is provided. */
  visual: ProjectVisualKind;
  /** Screenshot path under /public, e.g. '/images/projects/consultly.png'. */
  image: string | null;
  links: ProjectLinks;
  featured?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  blurb: string;
  icon: LucideIcon;
  accent: Accent;
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  current?: boolean;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  short: string;
  institution: string;
  status?: string;
}

export interface Achievement {
  value: number;
  decimals?: number;
  suffix: string;
  title: string;
  detail: string;
  accent: Accent;
}

export interface Highlight {
  icon: LucideIcon;
  title: string;
  detail: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  icon: LucideIcon;
}

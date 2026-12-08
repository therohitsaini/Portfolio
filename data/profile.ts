import {
  Bot,
  Building2,
  CalendarClock,
  Github,
  Layers,
  Linkedin,
  Mail,
  Radio,
  Rocket,
  ShoppingBag,
} from 'lucide-react';
import type { Highlight, SocialLink } from '@/types';

export const profile = {
  name: 'Rohit Suman',
  firstName: 'Rohit',
  initials: 'RS',
  title: 'Full Stack Developer (MERN)',
  specialty: 'Shopify & E-commerce Specialist',
  location: 'Kota, Rajasthan, India',
  experience: '1.5+ years',
  email: 'rohit.sangod74@gmail.com',

  /**
   * Portrait image. Drop a file in /public/images and set the path here,
   * e.g. '/images/rohit.jpg'. While null, an initials monogram is shown.
   */
  portrait: '/images/rohit.jpg' as string | null,

  /** Toggle `open` to switch the hero indicator on or off. */
  availability: {
    open: true,
    label: 'Available for new opportunities',
  },

  /**
   * Optional form backend (Formspree, Getform, your own API route…).
   * While null, the contact form opens the visitor's email app instead.
   */
  contactFormEndpoint: null as string | null,

  headline: 'Building digital products that work beautifully.',

  intro:
    'I’m Rohit, a Full Stack Developer specializing in Shopify, e-commerce ecosystems and scalable SaaS applications.',

  /** Short line shown under the wordmark in the navigation. */
  tagline: 'Full Stack Developer — Shopify & SaaS',

  about: [
    'I’m a full stack developer with 1.5+ years of professional experience across the MERN stack. I work on both sides of the wire: responsive React and Next.js interfaces up front; APIs, data models and production architecture behind them.',
    'Most of my work lives where commerce meets software — Shopify and BigCommerce apps, multi-tenant SaaS platforms, real-time communication and AI-powered features. I like owning a feature end to end, from the first sketch through to deployment.',
  ],
};

export const stats = [
  { value: 1.5, decimals: 1, suffix: '+', label: 'Years of experience' },
  { value: 3, decimals: 0, suffix: '+', label: 'Production-grade apps' },
  { value: 4, decimals: 0, suffix: '', label: 'Commerce platforms' },
];

export const highlights: Highlight[] = [
  {
    icon: CalendarClock,
    title: '1.5+ years of experience',
    detail: 'Professional full stack work, shipped to real users.',
  },
  {
    icon: Rocket,
    title: '3+ production-grade applications',
    detail: 'Built, deployed and maintained in production.',
  },
  {
    icon: ShoppingBag,
    title: 'Shopify & BigCommerce development',
    detail: 'Storefront apps, proxy apps and platform integrations.',
  },
  {
    icon: Layers,
    title: 'MERN stack engineering',
    detail: 'MongoDB, Express, React and Node.js, end to end.',
  },
  {
    icon: Building2,
    title: 'Multi-tenant SaaS architecture',
    detail: 'Tenant-specific data, configuration and dashboards.',
  },
  {
    icon: Radio,
    title: 'Real-time communication',
    detail: 'Live chat and messaging over Socket.io.',
  },
  {
    icon: Bot,
    title: 'AI integrations',
    detail: 'OpenAI-powered features inside product workflows.',
  },
];

export const socials: SocialLink[] = [
  {
    label: 'Email',
    handle: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    label: 'LinkedIn',
    handle: 'in/rohit-suman',
    href: 'https://linkedin.com/in/rohit-suman',
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    handle: 'therohitsaini',
    href: 'https://github.com/therohitsaini',
    icon: Github,
  },
];

/** Shown in the scrolling strip under the hero. */
export const focusAreas = [
  'Shopify Development',
  'SaaS Engineering',
  'MERN Stack',
  'E-commerce Integrations',
  'Real-time Applications',
  'AI Integrations',
  'Multi-tenant Architecture',
];

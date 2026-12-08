import type { Achievement, EducationItem, ExperienceItem } from '@/types';

/**
 * NOTE: the highlights and figures below were carried over from the previous
 * version of this site (sourced from the resume). Confirm each one is accurate
 * before publishing, and edit or remove any that are not.
 */
export const experience: ExperienceItem[] = [
  {
    company: 'SainiWeb Solutions Pvt. Ltd.',
    role: 'Full Stack Developer',
    period: 'May 2025 — Present',
    location: 'Kota',
    current: true,
    highlights: [
      'Built and deployed 3+ production-grade web applications using React, Node.js and MongoDB.',
      'Designed Shopify and BigCommerce proxy apps, reducing storefront integration time by 30%.',
      'Integrated REST APIs and Redis caching, improving application response time by 40%.',
      'Implemented role-based access control and owned features from architecture through deployment.',
    ],
    tags: ['React', 'Node.js', 'Shopify', 'BigCommerce', 'MongoDB', 'Redis'],
  },
  {
    company: 'Ryuteck Enterprises',
    role: 'Full Stack Developer Intern',
    period: 'February 2025 — April 2025',
    highlights: [
      'Built reusable React components to speed up UI development across modules.',
      'Integrated 5+ REST APIs and fixed critical bugs to improve application stability.',
      'Contributed to full stack MERN features, from database design to frontend implementation.',
    ],
    tags: ['React', 'REST APIs', 'MERN'],
  },
];

export const education: EducationItem[] = [
  {
    degree: 'Master of Computer Applications',
    short: 'MCA',
    institution: 'Modi Institute of Management & Technology, Kota',
    status: 'Pursuing',
  },
  {
    degree: 'Bachelor of Science',
    short: 'B.Sc.',
    institution: 'Dr. B.R. Ambedkar University, Agra',
  },
];

export const achievements: Achievement[] = [
  {
    value: 3,
    suffix: '+',
    title: 'Production-grade applications',
    detail: 'Built and deployed with React, Node.js and MongoDB.',
    accent: 'terracotta',
  },
  {
    value: 30,
    suffix: '%',
    title: 'Faster storefront integration',
    detail: 'Through reusable Shopify and BigCommerce proxy app architecture.',
    accent: 'sand',
  },
  {
    value: 40,
    suffix: '%',
    title: 'Faster response times',
    detail: 'By combining REST API integration with Redis caching.',
    accent: 'sand',
  },
  {
    value: 4,
    suffix: '',
    title: 'Commerce platforms',
    detail: 'Shopify, BigCommerce, Wix and PrestaShop.',
    accent: 'terracotta',
  },
];

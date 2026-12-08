import type { Project } from '@/types';

/**
 * Single source of truth for the Projects section.
 *
 * To update a project:
 *  - image:  add a screenshot to /public/images/projects and set the path,
 *            e.g. '/images/projects/consultly.png' (16:10 works best).
 *            While null, an abstract illustration is rendered instead.
 *  - links:  fill in real URLs only. Any link left as null is not rendered.
 *            `liveLabel` renames the "Live site" link; `more` adds extra links.
 *
 * Do not add URLs, metrics or client results that are not real.
 */
export const projects: Project[] = [
  {
    slug: 'consultly',
    title: 'Consultly',
    category: 'Shopify App · Live Expert Consultations',
    description:
      'A Shopify app, live on the Shopify App Store, that lets merchants offer video, audio and chat consultations to customers directly from their online store.',
    features: [
      'Video, audio and live chat consultations',
      'Consultant profiles and availability',
      'Bookings and communication-minute tracking',
      'Wallets, vouchers, commissions and withdrawals',
      'Admin, consultant and customer roles',
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'Shopify API', 'JWT'],
    accent: 'terracotta',
    visual: 'booking',
    image: null,
    links: {
      github: null,
      live: 'https://apps.shopify.com/consultly-live-expert-calls',
      liveLabel: 'Shopify App Store',
      caseStudy: null,
      more: [{ label: 'Demo store', href: 'https://consultly-expert-demo.myshopify.com/' }],
    },
    featured: true,
  },
  {
    slug: 'easy-country-blocker',
    title: 'Easy Country Blocker',
    category: 'PrestaShop & Wix · Storefront Access',
    description:
      'A store-access app that lets merchants block unwanted visitors by country, state, IP address, proxy, VPN or bot. I worked on its latest update for PrestaShop and on the same update for Wix.',
    features: [
      'Blocking by country and state',
      'IPv4 and IPv6 rules',
      'Proxy, VPN and bot blocking',
      'Selectable blocked-page templates',
    ],
    tech: ['PrestaShop', 'Wix', 'React', 'Node.js', 'REST APIs'],
    accent: 'sage',
    visual: 'geo',
    image: null,
    links: {
      github: null,
      live: 'https://addons.prestashop.com/en/international-localization/91467-easy-country-blocker.html',
      liveLabel: 'PrestaShop Marketplace',
      caseStudy: null,
    },
  },
  {
    slug: 'elegantsy-product-labels',
    title: 'Elegantsy Product Labels',
    category: 'PrestaShop Module · Merchandising',
    description:
      'A PrestaShop module I worked on that lets merchants add labels, stickers, tags, ribbons and badges to products to draw attention to offers.',
    features: [
      'Labels, stickers, tags, ribbons and badges',
      'Highlights specific products and offers',
      'Listed on the PrestaShop Marketplace',
    ],
    tech: ['PrestaShop', 'E-commerce'],
    accent: 'terracotta',
    visual: 'labels',
    image: null,
    links: {
      github: null,
      live: 'https://addons.prestashop.com/en/badges-logos/90060-elegantsy-product-labels.html',
      liveLabel: 'PrestaShop Marketplace',
      caseStudy: null,
    },
  },
  {
    slug: 'disposable24x7',
    title: 'Disposable24x7',
    category: 'E-commerce · Wholesale Marketplace',
    description:
      'A wholesale marketplace I worked on for disposable cups, plates, food containers, cutlery and packaging, built for restaurants, cafes, caterers and events.',
    features: [
      'Wholesale product catalogue',
      'Ordering open around the clock',
      'Built for business buyers',
    ],
    tech: ['MERN', 'E-commerce'],
    accent: 'sage',
    visual: 'commerce',
    image: null,
    links: { github: null, live: 'https://disposable24x7.com/', caseStudy: null },
  },
  {
    slug: 'website-builder-saas',
    title: 'Website Builder SaaS',
    category: 'SaaS · Website Customization',
    description:
      'A multi-user website builder where each tenant edits their site live — content, imagery, typography, colour and layout.',
    features: [
      'Multi-user customization',
      'Live website editing',
      'Images, fonts, colors and layouts',
      'Tenant-specific configurations',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    accent: 'terracotta',
    visual: 'builder',
    image: null,
    links: { github: null, live: null, caseStudy: null },
  },
];

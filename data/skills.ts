import { Bot, Cloud, Database, MonitorSmartphone, Server, ShoppingBag } from 'lucide-react';
import type { SkillCategory } from '@/types';

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    blurb: 'Interfaces that feel fast and considered.',
    icon: MonitorSmartphone,
    accent: 'terracotta',
    skills: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Redux', 'Tailwind CSS', 'Shadcn UI'],
  },
  {
    id: 'backend',
    title: 'Backend',
    blurb: 'APIs, auth and real-time services.',
    icon: Server,
    accent: 'sage',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Socket.io', 'JWT', 'Mongoose'],
  },
  {
    id: 'database',
    title: 'Database',
    blurb: 'Document, relational and in-memory stores.',
    icon: Database,
    accent: 'terracotta',
    skills: ['MongoDB', 'PostgreSQL', 'Redis'],
  },
  {
    id: 'ecommerce',
    title: 'E-commerce',
    blurb: 'Apps and integrations across platforms.',
    icon: ShoppingBag,
    accent: 'sage',
    skills: ['Shopify', 'BigCommerce', 'Wix', 'PrestaShop', 'Shopify Polaris'],
  },
  {
    id: 'ai',
    title: 'AI',
    blurb: 'Intelligence wired into product workflows.',
    icon: Bot,
    accent: 'terracotta',
    skills: ['OpenAI API', 'Third-party integrations'],
  },
  {
    id: 'deployment',
    title: 'Deployment',
    blurb: 'Shipping, hosting and version control.',
    icon: Cloud,
    accent: 'sage',
    skills: ['AWS', 'Cloudflare', 'Vercel', 'Render', 'Git', 'GitHub'],
  },
];

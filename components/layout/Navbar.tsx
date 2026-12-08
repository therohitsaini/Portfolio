'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/profile';
import { navItems } from '@/lib/site';
import { cn } from '@/lib/utils';

/** Tracks which nav section most recently crossed the middle of the viewport. */
function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id === 'home' ? '' : entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ['home', ...ids].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const sectionIds = navItems.map((item) => item.id);

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll and allow Escape to close while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500',
        // Transparent over the hero, solid ivory once the page moves.
        scrolled || open ? 'border-sand bg-ivory' : 'border-transparent bg-transparent',
      )}
    >
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <a
          href="#home"
          onClick={() => setOpen(false)}
          aria-label={`${profile.name} — back to top`}
          className="leading-none"
        >
          <span className="block text-[13px] font-semibold uppercase tracking-[0.22em]">
            {profile.name}
          </span>
          <span className="mt-1.5 block text-[11px] tracking-wide text-charcoal/60">
            {profile.tagline}
          </span>
        </a>

        <div className="flex items-center gap-10">
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-9">
              {navItems.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'relative block py-2 text-sm transition-colors duration-300',
                        isActive ? 'text-charcoal' : 'text-charcoal/60 hover:text-charcoal',
                      )}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-x-0 -bottom-px h-px bg-terracotta"
                          transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <a
            href={`mailto:${profile.email}`}
            className="group hidden h-10 items-center gap-2 bg-terracotta px-5 text-sm font-medium text-charcoal transition-colors duration-300 hover:bg-charcoal hover:text-ivory sm:inline-flex"
          >
            Let’s talk
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="-mr-2 flex h-11 items-center px-2 text-sm font-medium md:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-sand bg-ivory md:hidden"
          >
            <div className="container-page pb-8 pt-2">
              <ul>
                {navItems.map((item, i) => (
                  <li key={item.id} className="border-b border-sand">
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-5 font-display text-4xl"
                    >
                      {item.label}
                      <span className="font-sans text-xs text-charcoal/50">0{i + 1}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={`mailto:${profile.email}`}
                onClick={() => setOpen(false)}
                className="mt-8 flex min-h-[3.25rem] items-center justify-between bg-terracotta px-5 text-[15px] font-medium text-charcoal"
              >
                {profile.email}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

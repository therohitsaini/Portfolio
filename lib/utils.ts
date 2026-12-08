import type { Accent } from '@/types';

/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

/** RGB triplets consumed by the `.accent-*` utilities in globals.css. */
const ACCENT_RGB: Record<Accent, string> = {
  terracotta: '193 107 69',
  sage: '120 129 106',
  sand: '215 200 174',
};

/** Inline style that scopes the accent colour for a subtree. */
export function accentStyle(accent: Accent): Record<string, string> {
  return { '--accent': ACCENT_RGB[accent] };
}

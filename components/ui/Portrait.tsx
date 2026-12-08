import Image from 'next/image';
import { profile } from '@/data/profile';
import { cn } from '@/lib/utils';

interface PortraitProps {
  /** Rendered size hint for next/image, e.g. '(min-width: 1024px) 38vw, 90vw'. */
  sizes: string;
  className?: string;
  priority?: boolean;
}

/**
 * Portrait slot. Renders `profile.portrait` through next/image when it is set
 * (see data/profile.ts) with a warm editorial grade; otherwise a typographic
 * monogram plate stands in. The parent controls size and shape via `className`.
 */
export function Portrait({ sizes, className, priority }: PortraitProps) {
  return (
    <div className={cn('relative overflow-hidden bg-sand', className)}>
      {profile.portrait ? (
        // The photo is pre-backed on the palette sand (#D7C8AE), so it is shown
        // ungraded to keep its background flush with the plate.
        <Image
          src={profile.portrait}
          alt={`Portrait of ${profile.name}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top"
        />
      ) : (
        <div role="img" aria-label={`${profile.name} monogram`} className="absolute inset-0">
          <span className="absolute -top-[0.13em] left-[0.02em] select-none font-display text-[clamp(11rem,34vw,24rem)] leading-none tracking-[-0.06em] text-charcoal/90 lg:text-[clamp(14rem,24vw,24rem)]">
            {profile.initials}
          </span>
          <span className="absolute right-0 top-0 h-full w-px bg-charcoal/10" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}

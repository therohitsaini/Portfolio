import { cn } from '@/lib/utils';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  id?: string;
  /** Use 'dark' on charcoal sections. */
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Editorial section opener: a small numbered marker in the margin column and
 * a large serif title in the content column.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  id,
  tone = 'light',
  className,
}: SectionHeadingProps) {
  const dark = tone === 'dark';
  return (
    <Reveal className={cn('mb-16 grid gap-x-10 gap-y-6 lg:mb-24 lg:grid-cols-12', className)}>
      <p className={cn('eyebrow flex items-baseline gap-3 lg:col-span-3 lg:pt-4', dark ? 'text-ash' : 'text-charcoal/60')}>
        <span className="text-terracotta">({index})</span>
        {eyebrow}
      </p>
      <div className="lg:col-span-9">
        <h2
          id={id}
          className="max-w-4xl text-[clamp(2.6rem,6vw,5.5rem)] leading-[0.98] tracking-[-0.02em]"
        >
          {title}
        </h2>
        {description && (
          <p className={cn('mt-7 max-w-lg text-lg leading-relaxed', dark ? 'text-ash' : 'text-charcoal/70')}>
            {description}
          </p>
        )}
      </div>
    </Reveal>
  );
}

/** Italic emphasis inside serif headings. */
export function Accent({ children }: { children: React.ReactNode }) {
  return <em className="italic">{children}</em>;
}

import Image from 'next/image';
import { Bot, Check, Globe2, MousePointer2, ShoppingBag, Type, Video, X } from 'lucide-react';
import type { Project, ProjectVisualKind } from '@/types';
import { cn } from '@/lib/utils';

/**
 * Project media slot. Renders the real screenshot when `project.image` is set;
 * otherwise a quiet, diagram-like illustration of the product's core idea.
 * These illustrations are placeholders, not depictions of the real UI.
 */
export function ProjectVisual({ project, className }: { project: Project; className?: string }) {
  return (
    <div className={cn('relative overflow-hidden bg-sand text-charcoal', className)}>
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover object-top"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center p-8 sm:p-12" aria-hidden="true">
          {VISUALS[project.visual]}
        </div>
      )}
    </div>
  );
}

const sheet = 'border border-charcoal/10 bg-ivory shadow-[0_24px_48px_-28px_rgb(23_25_22/0.55)]';
const line = 'h-1.5 bg-charcoal/15';

const VISUALS: Record<ProjectVisualKind, React.ReactNode> = {
  /* Booking slots + a live call tile */
  booking: (
    <div className="flex w-full max-w-lg items-end justify-center gap-5">
      <div className={cn(sheet, 'w-[52%] p-5')}>
        <div className={cn(line, 'w-20')} />
        <div className="mt-5 grid grid-cols-3 gap-2">
          {Array.from({ length: 9 }, (_, i) => (
            <span
              key={i}
              className={cn('h-7 border', i === 4 ? 'accent-bg accent-border' : 'border-charcoal/15')}
            />
          ))}
        </div>
        <div className="mt-5 h-8 bg-charcoal" />
      </div>
      <div className={cn(sheet, 'mb-8 w-[38%] animate-float p-5')}>
        <div className="flex items-center justify-between">
          <Video className="h-4 w-4" strokeWidth={1.5} />
          <span className="flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.16em] text-charcoal/60">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sage" />
            Live
          </span>
        </div>
        <div className="mt-5 flex justify-center -space-x-3">
          <span className="h-12 w-12 rounded-full border-2 border-ivory bg-sand" />
          <span className="accent-bg h-12 w-12 rounded-full border-2 border-ivory" />
        </div>
        <div className={cn(line, 'mx-auto mt-5 w-2/3')} />
      </div>
    </div>
  ),

  /* Conversation with an AI reply being typed */
  chat: (
    <div className={cn(sheet, 'w-full max-w-[19rem] space-y-3 p-5')}>
      <div className="flex items-center gap-2.5 border-b border-charcoal/10 pb-4">
        <Bot className="h-4 w-4" strokeWidth={1.5} />
        <div className={cn(line, 'w-20')} />
        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-sage" />
      </div>
      <div className="w-3/5 bg-sand/60 p-3">
        <div className={cn(line, 'w-full')} />
        <div className={cn(line, 'mt-2 w-2/3')} />
      </div>
      <div className="ml-auto w-1/2 bg-charcoal p-3">
        <div className="h-1.5 w-full bg-ivory/50" />
      </div>
      <div className="flex w-14 items-center justify-center gap-1.5 bg-sand/60 py-3">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="accent-bg h-1.5 w-1.5 animate-blink rounded-full"
            style={{ animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </div>
    </div>
  ),

  /* Editor: style sidebar + canvas with a selected block */
  builder: (
    <div className={cn(sheet, 'flex w-full max-w-sm gap-4 p-4')}>
      <div className="w-1/4 space-y-3 border-r border-charcoal/10 pr-4">
        <Type className="h-4 w-4" strokeWidth={1.5} />
        <div className="grid grid-cols-2 gap-1.5">
          <span className="h-5 bg-terracotta" />
          <span className="h-5 bg-sage" />
          <span className="h-5 bg-sand" />
          <span className="h-5 bg-charcoal" />
        </div>
        <div className={cn(line, 'w-full')} />
        <div className={cn(line, 'w-2/3')} />
      </div>
      <div className="relative flex-1 space-y-2.5">
        <div className="h-3 bg-charcoal/15" />
        <div className="accent-border relative h-20 border border-dashed">
          <span className="accent-bg absolute -left-1 -top-1 h-2 w-2" />
          <span className="accent-bg absolute -bottom-1 -right-1 h-2 w-2" />
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="h-9 bg-sand/70" />
          <div className="h-9 bg-sand/70" />
        </div>
        <MousePointer2 className="absolute bottom-8 right-6 h-4 w-4 animate-float fill-charcoal" />
      </div>
    </div>
  ),

  /* Globe with per-region allow / block rules */
  geo: (
    <div className="flex w-full max-w-sm items-center justify-center gap-7">
      <div className="relative grid h-28 w-28 shrink-0 place-items-center">
        <span className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-charcoal/40" />
        <Globe2 className="h-14 w-14" strokeWidth={0.9} />
      </div>
      <div className={cn(sheet, 'flex-1 p-4')}>
        {[true, false, true, false].map((allowed, i) => (
          <div
            key={i}
            className="flex items-center gap-3 border-b border-charcoal/10 py-2.5 last:border-0"
          >
            <span className="h-3 w-4 bg-charcoal/20" />
            <div className={cn(line, 'flex-1')} />
            {allowed ? (
              <Check className="h-3.5 w-3.5 text-sage-deep" strokeWidth={2} />
            ) : (
              <X className="h-3.5 w-3.5 text-terracotta-deep" strokeWidth={2} />
            )}
          </div>
        ))}
      </div>
    </div>
  ),

  /* Product tiles carrying ribbons, badges and tags */
  labels: (
    <div className="grid w-full max-w-sm grid-cols-3 gap-4">
      {['Sale', 'New', '−20%'].map((label, i) => (
        <div key={label} className={cn(sheet, 'relative p-3', i === 1 && 'animate-float')}>
          <div className="aspect-[4/5] bg-sand/70" />
          <div className={cn(line, 'mt-3 w-full')} />
          <div className="mt-2 h-1.5 w-1/2 bg-charcoal/40" />
          <span
            className={cn(
              'absolute px-2 py-1 text-[9px] font-medium uppercase tracking-[0.14em]',
              i === 0 && 'accent-bg -left-2 top-4 text-charcoal',
              i === 1 && '-right-2 -top-2 rounded-full bg-charcoal px-2.5 py-2.5 text-ivory',
              i === 2 && 'bottom-14 right-0 bg-sage text-charcoal',
            )}
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  ),

  /* Product grid + bag */
  commerce: (
    <div className="relative w-full max-w-sm">
      <div className={cn(sheet, 'grid grid-cols-3 gap-3 p-4')}>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="space-y-2">
            <div className={cn('aspect-[4/5]', i === 1 ? 'accent-bg' : 'bg-sand/70')} />
            <div className={cn(line, 'w-full')} />
            <div className="h-1.5 w-1/2 bg-charcoal/40" />
          </div>
        ))}
      </div>
      <div className={cn(sheet, 'absolute -right-4 -top-5 flex animate-float items-center gap-2.5 px-3.5 py-2.5')}>
        <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
        <span className="text-xs font-medium tabular-nums">3</span>
      </div>
    </div>
  ),
};

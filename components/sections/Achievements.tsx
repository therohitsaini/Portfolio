import { Counter } from '@/components/ui/Counter';
import { Reveal } from '@/components/ui/Reveal';
import { Accent } from '@/components/ui/SectionHeading';
import { achievements } from '@/data/experience';
import { accentStyle, cn } from '@/lib/utils';

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-title"
      className="bg-surface py-28 text-ivory lg:py-40"
    >
      <div className="container-page grid gap-x-10 gap-y-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow flex items-baseline gap-3 text-ash">
            <span className="text-terracotta">(05)</span>
            Achievements
          </p>
          <h2
            id="achievements-title"
            className="mt-8 text-[clamp(2.6rem,4.6vw,4.25rem)] leading-[1] tracking-[-0.02em]"
          >
            Outcomes, not <Accent>just output.</Accent>
          </h2>
        </Reveal>

        {/* Ruled 2 × 2 ledger of figures */}
        <ul className="grid border-t border-ivory/20 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {achievements.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={(i % 2) * 0.08}
              className={cn(
                'border-b border-ivory/20 py-10 sm:py-12',
                i % 2 === 0 ? 'sm:pr-10' : 'sm:border-l sm:pl-10',
              )}
            >
              <p
                style={accentStyle(item.accent)}
                className="font-display text-[clamp(5rem,9vw,8.5rem)] leading-[0.85] tracking-[-0.03em]"
              >
                <Counter value={item.value} decimals={item.decimals} />
                <span className="accent-text">{item.suffix}</span>
              </p>
              <h3 className="mt-8 font-sans text-lg font-medium">{item.title}</h3>
              <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-ash">{item.detail}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

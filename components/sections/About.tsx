import { Counter } from '@/components/ui/Counter';
import { Reveal } from '@/components/ui/Reveal';
import { highlights, profile, stats } from '@/data/profile';

export function About() {
  const [lead, ...rest] = profile.about;

  return (
    <section id="about" aria-labelledby="about-title" className="py-28 lg:py-44">
      <div className="container-page">
        <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <h2 id="about-title" className="eyebrow flex items-baseline gap-3 font-sans font-medium text-charcoal/60 lg:pt-4">
              <span className="text-terracotta">(01)</span>
              About
            </h2>
          </Reveal>

          <div className="lg:col-span-9">
            {/* Lead statement set large, as the section's headline */}
            <Reveal>
              <p className="font-display text-[clamp(1.9rem,3.6vw,3.4rem)] leading-[1.12] tracking-[-0.01em]">
                {lead}
              </p>
            </Reveal>

            <div className="mt-14 grid gap-x-10 gap-y-12 lg:mt-20 lg:grid-cols-9">
              <Reveal className="lg:col-span-4 lg:col-start-1">
                <div className="space-y-5 text-lg leading-relaxed text-charcoal/75">
                  {rest.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-6">
                <dl className="border-t border-charcoal">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-baseline justify-between gap-6 border-b border-sand py-5"
                    >
                      <dt className="text-[15px] text-charcoal/70">{stat.label}</dt>
                      <dd className="font-display text-6xl leading-none tracking-[-0.02em]">
                        <Counter value={stat.value} decimals={stat.decimals} />
                        <span className="text-terracotta">{stat.suffix}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </div>

        {/* What I bring — an indexed list rather than a card grid */}
        <div className="mt-24 grid gap-x-10 lg:mt-36 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <h3 className="eyebrow font-sans font-medium text-charcoal/60">What I bring</h3>
          </Reveal>
          <ol className="mt-8 border-t border-charcoal lg:col-span-9 lg:mt-0">
            {highlights.map(({ icon: Icon, title, detail }, i) => (
              <Reveal
                as="li"
                key={title}
                y={16}
                className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-1 border-b border-sand py-6 transition-colors duration-500 hover:border-charcoal sm:grid-cols-[4rem_1.1fr_1fr_auto] sm:gap-x-8"
              >
                <span className="text-xs tabular-nums text-charcoal/50">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h4 className="font-display text-2xl leading-tight transition-transform duration-500 group-hover:translate-x-2 sm:text-[1.75rem]">
                  {title}
                </h4>
                <p className="col-start-2 text-[15px] leading-relaxed text-charcoal/70 sm:col-start-3">
                  {detail}
                </p>
                <Icon
                  className="hidden h-5 w-5 self-center text-sage transition-colors duration-500 group-hover:text-terracotta sm:block"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

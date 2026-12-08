import { ArrowUpRight } from 'lucide-react';
import { ContactForm } from '@/components/ui/ContactForm';
import { CopyEmail } from '@/components/ui/CopyEmail';
import { Reveal } from '@/components/ui/Reveal';
import { Accent } from '@/components/ui/SectionHeading';
import { profile, socials } from '@/data/profile';

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-28 lg:py-44">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow flex items-baseline gap-3 text-charcoal/60">
            <span className="text-terracotta">(06)</span>
            Contact
          </p>
          <h2
            id="contact-title"
            className="mt-8 max-w-6xl text-[clamp(3.25rem,10vw,10rem)] leading-[0.9] tracking-[-0.03em]"
          >
            Let’s build something <Accent>worth shipping.</Accent>
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-x-10 gap-y-16 lg:mt-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="max-w-sm text-lg leading-relaxed text-charcoal/75">
              Have a Shopify app, a SaaS product or a full stack role in mind? Send a message and
              I’ll reply as soon as I can.
            </p>

            <div className="mt-12 border-t border-charcoal pt-5">
              <p className="eyebrow text-charcoal/60">Email</p>
              <a
                href={`mailto:${profile.email}`}
                className="link-line mt-4 inline-block break-all font-display text-[1.7rem] leading-tight sm:text-3xl"
              >
                {profile.email}
              </a>
              <div className="mt-4">
                <CopyEmail email={profile.email} />
              </div>
            </div>

            <ul className="mt-12 border-t border-charcoal">
              {socials
                .filter((s) => s.href.startsWith('http'))
                .map(({ label, handle, href }) => (
                  <li key={label} className="border-b border-sand">
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-baseline justify-between gap-4 py-5"
                    >
                      <span className="font-display text-2xl">{label}</span>
                      <span className="flex items-center gap-3 text-sm text-charcoal/65">
                        {handle}
                        <ArrowUpRight
                          className="h-4 w-4 text-terracotta transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </a>
                  </li>
                ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

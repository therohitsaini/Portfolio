import { profile, socials } from '@/data/profile';
import { navItems } from '@/lib/site';
import { BackToTop } from './BackToTop';

export function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="container-page pb-10 pt-20 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="max-w-md font-display text-4xl leading-[1.05] sm:text-5xl">
              {profile.title},<br />
              <em className="italic text-sand">{profile.specialty}.</em>
            </p>
            <p className="mt-6 text-sm text-ash">{profile.location}</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <p className="eyebrow mb-5 text-ash">Navigate</p>
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="link-line text-[15px]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <p className="eyebrow mb-5 text-ash">Connect</p>
            <ul className="space-y-3">
              {socials.map(({ label, href }) => {
                const external = href.startsWith('http');
                return (
                  <li key={label}>
                    <a
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="link-line text-[15px]"
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-2 lg:justify-self-end">
            <BackToTop />
          </div>
        </div>

        {/* Oversized wordmark */}
        <p
          className="mt-20 select-none whitespace-nowrap font-display text-[clamp(3rem,21.6vw,20.4rem)] leading-[0.8] tracking-[-0.03em] text-ivory lg:mt-28"
          aria-hidden="true"
        >
          {profile.name}
        </p>

        <div className="mt-10 flex flex-col gap-2 border-t border-ivory/15 pt-6 text-xs text-ash sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>Designed and built in Kota, India</p>
        </div>
      </div>
    </footer>
  );
}

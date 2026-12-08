/** Endless horizontal strip. The second copy is decorative and hidden from assistive tech. */
export function Marquee({ items }: { items: string[] }) {
  const Row = ({ hidden }: { hidden?: boolean }) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-8 font-display text-2xl italic text-charcoal sm:text-[1.75rem]">
            {item}
          </span>
          <span className="h-1.5 w-1.5 bg-terracotta" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Focus areas" className="overflow-hidden border-y border-sand py-5">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}

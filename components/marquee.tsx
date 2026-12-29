const disciplines = [
  "Product design",
  "UX research",
  "Mobile & web apps",
  "Prototyping",
  "Design systems",
];

/* Single kinetic strip separating work from the about teaser. */
export function Marquee() {
  const row = [...disciplines, ...disciplines];

  return (
    <section
      aria-label="Disciplines"
      className="overflow-hidden border-y border-line py-6"
    >
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="text-3xl font-medium tracking-tight text-muted md:text-5xl">
              {item}
            </span>
            <span className="text-accent" aria-hidden>
              ✳
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}

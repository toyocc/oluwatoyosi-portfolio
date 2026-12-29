import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { Reveal } from "@/components/reveal";

function ProjectMeta({
  title,
  headline,
  discipline,
}: {
  title: string;
  headline: string;
  discipline: string;
}) {
  return (
    <div className="border-t border-line pt-4">
      <h3 className="text-2xl font-medium tracking-tight transition-colors group-hover:text-accent">
        {title}
      </h3>
      <p className="mt-3 max-w-sm text-base leading-relaxed text-muted">
        {headline}
      </p>
      <p className="mt-4 text-sm text-muted">{discipline}</p>
    </div>
  );
}

/*
  Composed exports (Zabu, BetaRide) fill the box; the transparent PayForward
  mockup floats inside the brand lavender panel.
*/
function ProjectVisual({
  src,
  alt,
  transparent,
  aspect,
  sizes,
}: {
  src: string;
  alt: string;
  transparent: boolean;
  aspect: string;
  sizes: string;
}) {
  if (transparent) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden rounded-3xl bg-panel ${aspect}`}
      >
        <Image
          src={src}
          alt={alt}
          width={972}
          height={661}
          sizes={sizes}
          className="w-[82%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-3xl ${aspect}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
    </div>
  );
}

export function SelectedWork() {
  const [payforward, zabu, betaride] = projects;

  return (
    <section className="px-4 py-28 md:px-8 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <h2 className="max-w-3xl text-4xl font-medium tracking-tighter md:text-6xl">
            My projects
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-y-24 md:mt-24 md:grid-cols-12 md:gap-x-8">
          {/* Row 1: wide visual left, meta right, bottom-aligned */}
          <Reveal className="md:col-span-8">
            <Link href="/work" className="group block">
              <ProjectVisual
                src={payforward.image}
                alt={payforward.imageAlt}
                transparent={payforward.transparent}
                aspect="aspect-[16/11]"
                sizes="(max-width: 768px) 100vw, 66vw"
              />
              <div className="mt-6 md:hidden">
                <ProjectMeta {...payforward} />
              </div>
            </Link>
          </Reveal>
          <Reveal delay={0.15} className="hidden self-end md:col-span-4 md:block">
            <Link href="/work" className="group block">
              <ProjectMeta {...payforward} />
            </Link>
          </Reveal>

          {/* Row 2: meta left, visual right, pushed down for offset rhythm */}
          <Reveal className="hidden self-start md:col-span-4 md:block md:pt-24">
            <Link href="/work" className="group block">
              <ProjectMeta {...zabu} />
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-7 md:col-start-6 md:mt-12">
            <Link href="/work" className="group block">
              <ProjectVisual
                src={zabu.image}
                alt={zabu.imageAlt}
                transparent={zabu.transparent}
                aspect="aspect-[16/9]"
                sizes="(max-width: 768px) 100vw, 58vw"
              />
              <div className="mt-6 md:hidden">
                <ProjectMeta {...zabu} />
              </div>
            </Link>
          </Reveal>

          {/* Row 3: full-bleed visual, meta below */}
          <Reveal className="md:col-span-12">
            <Link href="/work" className="group block">
              <ProjectVisual
                src={betaride.image}
                alt={betaride.imageAlt}
                transparent={betaride.transparent}
                aspect="aspect-[16/10] md:aspect-[2/1]"
                sizes="100vw"
              />
              <div className="mt-6 md:max-w-xl">
                <ProjectMeta {...betaride} />
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

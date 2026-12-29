import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

export function AboutTeaser() {
  return (
    <section className="px-4 py-28 md:px-8 md:py-40">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-5">
          {/* TODO: replace with a real portrait of Toyosi, ~1000x1250 */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image
              src="https://picsum.photos/seed/studio-desk-portrait/1000/1250?grayscale"
              alt="Portrait of Oluwatoyosi Falodun"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="flex flex-col justify-center md:col-span-6 md:col-start-7">
          <Reveal>
            <h2 className="text-4xl font-medium tracking-tighter md:text-6xl">
              Design is how software earns trust.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted">
              Over three years designing human-centered fintech and mobility
              products, from the first research call to shipped pixels. I care
              most about the details people never consciously notice.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <Link
              href="/about"
              className="group mt-10 inline-flex items-center gap-2 text-lg font-medium transition-colors hover:text-accent"
            >
              More about me
              <span className="inline-block transition-transform group-hover:translate-x-1.5">
                →
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

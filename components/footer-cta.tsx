import {
  LinkedinLogo,
  BehanceLogo,
  MediumLogo,
} from "@phosphor-icons/react/dist/ssr";
import { Magnetic } from "@/components/magnetic";
import { Reveal } from "@/components/reveal";

export function FooterCta() {
  return (
    <footer className="border-t border-line px-4 pb-10 pt-28 md:px-8 md:pt-40">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <h2 className="max-w-4xl text-5xl font-medium leading-[1.02] tracking-tighter md:text-8xl">
            Want to work together?
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-12">
            <Magnetic>
              <a
                href="mailto:toyosifalodun0@gmail.com"
                className="inline-flex items-center rounded-full bg-accent px-8 py-4 text-base font-medium text-white transition-colors hover:bg-foreground hover:text-background active:scale-[0.98]"
              >
                Let&apos;s connect
              </a>
            </Magnetic>
          </div>
        </Reveal>

        <div className="mt-24 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-muted">
            Oluwatoyosi Falodun, Digital Product & UX Designer. 2026.
          </p>
          <div className="flex items-center gap-5">
            {/* TODO: point these at the real profile URLs */}
            <a
              href="https://linkedin.com"
              aria-label="LinkedIn"
              className="text-muted transition-colors hover:text-accent"
            >
              <LinkedinLogo size={20} />
            </a>
            <a
              href="https://behance.net"
              aria-label="Behance"
              className="text-muted transition-colors hover:text-accent"
            >
              <BehanceLogo size={20} />
            </a>
            <a
              href="https://medium.com"
              aria-label="Medium"
              className="text-muted transition-colors hover:text-accent"
            >
              <MediumLogo size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

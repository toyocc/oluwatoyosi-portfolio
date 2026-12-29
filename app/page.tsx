import { Hero } from "@/components/hero";
import { SelectedWork } from "@/components/selected-work";
import { Marquee } from "@/components/marquee";
import { AboutTeaser } from "@/components/about-teaser";
import { FooterCta } from "@/components/footer-cta";

export default function Home() {
  return (
    <main>
      <Hero />
      <SelectedWork />
      <Marquee />
      <AboutTeaser />
      <FooterCta />
    </main>
  );
}

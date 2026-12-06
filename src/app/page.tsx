import { Chapters } from "@/components/Chapters";
import { FeaturedCards } from "@/components/FeaturedCards";
import { GospelBand } from "@/components/GospelBand";
import { Hero } from "@/components/Hero";

export default function HomePage() {
  return (
    <main id="content">
      <Hero />
      <FeaturedCards />
      <GospelBand />
      <Chapters />
    </main>
  );
}

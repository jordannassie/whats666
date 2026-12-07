import { Chapters } from "@/components/Chapters";
import { FeaturedCards } from "@/components/FeaturedCards";
import { GospelBand } from "@/components/GospelBand";
import { Hero } from "@/components/Hero";
import { MovieSection } from "@/components/MovieSection";

export default function HomePage() {
  return (
    <main id="content">
      <Hero />
      <FeaturedCards />
      <MovieSection />
      <GospelBand />
      <Chapters />
    </main>
  );
}

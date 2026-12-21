import { EssentialGuides } from "@/components/EssentialGuides";
import { GospelBand } from "@/components/GospelBand";
import { Hero } from "@/components/Hero";
import { LatestNews } from "@/components/LatestNews";
import { MovieSection } from "@/components/MovieSection";

export default function HomePage() {
  return (
    <main id="content" className="home-page">
      <Hero />
      <LatestNews />
      <MovieSection />
      <EssentialGuides />
      <GospelBand />
    </main>
  );
}

import { BreakingNewsTicker } from "@/components/BreakingNewsTicker";
import { EssentialGuides } from "@/components/EssentialGuides";
import { GospelBand } from "@/components/GospelBand";
import { Hero } from "@/components/Hero";
import { LatestNews } from "@/components/LatestNews";
import { MovieSection } from "@/components/MovieSection";
import { WatchIndexSection } from "@/components/WatchIndexSection";

export default function HomePage() {
  return (
    <main id="content" className="home-page">
      <BreakingNewsTicker />
      <Hero />
      <WatchIndexSection />
      <LatestNews />
      <MovieSection />
      <EssentialGuides />
      <GospelBand />
    </main>
  );
}

import { HeroCarousel } from "@/components/hero-carousel";
import { Navigation } from "@/components/navigation";

export default function Home() {
  return (
    <main className="app-shell">
      <Navigation />
      <section className="page-main">
        <HeroCarousel />
        <h1 className="homepage-heading"><span className="pink">Explore</span> Featured Characters</h1>
      </section>
    </main>
  );
}


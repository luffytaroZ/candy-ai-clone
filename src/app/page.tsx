import { CharacterGallery } from "@/components/character-gallery";
import { HeroCarousel } from "@/components/hero-carousel";
import { Navigation } from "@/components/navigation";

export default function Home() {
  return (
    <main className="app-shell">
      <Navigation />
      <section className="page-main">
        <HeroCarousel />
        <CharacterGallery />
      </section>
    </main>
  );
}


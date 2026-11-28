import { CharacterGallery } from "@/components/character-gallery";
import { ContentSections } from "@/components/content-sections";
import { HeroCarousel } from "@/components/hero-carousel";
import { Navigation } from "@/components/navigation";

export default function Home() {
  return (
    <main className="app-shell">
      <Navigation />
      <section className="page-main">
        <HeroCarousel />
        <CharacterGallery />
        <ContentSections />
      </section>
    </main>
  );
}


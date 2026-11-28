import { CharacterGallery } from "@/components/character-gallery";
import { ContentSections } from "@/components/content-sections";
import { HeroCarousel } from "@/components/hero-carousel";
import { Navigation } from "@/components/navigation";
import { faqs } from "@/data/site-data";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Candy AI",
      url: "https://goal-make-a-clone-site-of.vercel.app",
      description: "Create personalized virtual companions and explore realistic AI characters.",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    },
  ],
};

export default function Home() {
  return (
    <main className="app-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Navigation />
      <section className="page-main">
        <HeroCarousel />
        <CharacterGallery />
        <ContentSections />
      </section>
    </main>
  );
}

